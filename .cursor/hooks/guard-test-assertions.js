#!/usr/bin/env node
/** Cursor afterFileEdit guard. Input JSON: { file_path, edits: [{ old_string, new_string }] }. */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

function deny(message) {
  process.stderr.write(`guard-test-assertions: BLOCKED — ${message}\n`);
  process.exit(2);
}

function readStdin() {
  return new Promise((resolve, reject) => {
    let input = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => { input += chunk; });
    process.stdin.on('end', () => resolve(input));
    process.stdin.on('error', reject);
  });
}

function normalizePath(filePath) {
  return filePath.replace(/\\/g, '/').replace(/^\.\//, '');
}

function isGuardedPath(filePath) {
  const normalized = normalizePath(filePath);
  return /(?:^|\/)tests\//.test(normalized) || /(?:^|\/)pages\//.test(normalized);
}

function reconstructBefore(afterContent, edits) {
  let before = afterContent;
  for (let i = edits.length - 1; i >= 0; i -= 1) {
    const edit = edits[i] || {};
    if (typeof edit.old_string === 'string' && typeof edit.new_string === 'string') {
      const index = before.indexOf(edit.new_string);
      if (index !== -1) {
        before = before.slice(0, index) + edit.old_string + before.slice(index + edit.new_string.length);
      }
    }
  }
  return before;
}

function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .map((line) => line.replace(/(^|[^:])\/\/.*$/, '$1'))
    .join('\n');
}

function countExpects(source) {
  return (stripComments(source).match(/\bexpect\s*\(/g) || []).length;
}

function extractExpectCalls(source) {
  const text = stripComments(source);
  const calls = [];
  const matcher = /\bexpect\s*\(/g;
  let match;

  while ((match = matcher.exec(text))) {
    const start = match.index;
    let depth = 1;
    let quote = null;
    let escaped = false;
    let end = matcher.lastIndex;
    for (; end < text.length && depth > 0; end += 1) {
      const char = text[end];
      if (quote) {
        if (escaped) escaped = false;
        else if (char === '\\') escaped = true;
        else if (char === quote) quote = null;
        continue;
      }
      if (char === '"' || char === "'" || char === '`') { quote = char; continue; }
      if (char === '(') depth += 1;
      else if (char === ')') depth -= 1;
    }
    calls.push(text.slice(start, end));
    matcher.lastIndex = end;
  }
  return calls;
}

function normalizeExpect(call) {
  return call.replace(/\s+/g, '');
}

function violation(source) {
  const code = stripComments(source);
  if (/\b(?:page|this\.page)\.waitForTimeout\s*\(/.test(code)) return 'page.waitForTimeout is forbidden';
  if (/\b(?:getBy|locator)\s*\(\s*(['"`])xpath=/.test(code) || /\blocator\s*\(\s*(['"`])\.\//.test(code)) return 'XPath locator is forbidden';
  if (/:\s*any\b|\bas\s+any\b|<\s*any\s*>/.test(code)) return 'the any type is forbidden';
  if (/\b(?:test|it)\.describe\s*\([^\n]*\btag\s*:/.test(code)) return 'test.describe() cannot carry a tag';
  if (/\b(?:password|passwd|secret|api[_-]?token|access[_-]?token|client[_-]?secret)\b\s*[:=]\s*(['"`])[^'"`\s]{4,}\1/i.test(code)) return 'hardcoded credential is forbidden';
  return null;
}

function weakenedExpect(before, after) {
  const beforeCalls = extractExpectCalls(before);
  const afterCalls = extractExpectCalls(after);
  if (afterCalls.length < beforeCalls.length) return `expect( count dropped (${beforeCalls.length} to ${afterCalls.length})`;

  const remaining = afterCalls.map(normalizeExpect);
  for (const call of beforeCalls) {
    const normalized = normalizeExpect(call);
    const index = remaining.indexOf(normalized);
    if (index !== -1) {
      remaining.splice(index, 1);
      continue;
    }

    // If the subject and matcher remain but the matcher was changed to a weaker form, block it.
    const subject = (call.match(/^\bexpect\s*\(([^)]*)\)/) || [])[1];
    if (subject && afterCalls.some((candidate) => candidate.includes(subject) && candidate.length < call.length)) {
      return 'an expect(...) assertion was shortened or weakened';
    }
    return 'an existing expect(...) assertion was removed or changed';
  }
  return null;
}

async function main() {
  let payload;
  try {
    const raw = await readStdin();
    payload = raw.trim() ? JSON.parse(raw) : {};
  } catch (error) {
    deny(`invalid stdin JSON (${error.message})`);
  }

  const filePath = payload.file_path;
  if (typeof filePath !== 'string' || !isGuardedPath(filePath)) process.exit(0);

  let after;
  try {
    after = fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    deny(`cannot read ${filePath} (${error.message})`);
  }

  const edits = Array.isArray(payload.edits) ? payload.edits : [];
  const before = reconstructBefore(after, edits);
  const bad = violation(after);
  if (bad) deny(`${path.basename(filePath)}: ${bad}`);

  if (/(?:^|\/)tests\//.test(normalizePath(filePath))) {
    const weakened = weakenedExpect(before, after);
    if (weakened) deny(`${path.basename(filePath)}: ${weakened}`);
  }

  process.exit(0);
}

main().catch((error) => deny(`unexpected error (${error.message})`));