#!/usr/bin/env node

import { execSync } from 'node:child_process';
import fs from 'node:fs';
import { synthesizeNarrative } from '../src/narrator.js';

const args = process.argv.slice(2);

function showHelp() {
  console.log(`
git-narrate - Generate architectural PR narratives and Mermaid diagrams from Git diffs

Usage:
  npx git-narrate [options]

Options:
  --staged           Inspect staged changes (git diff --cached) [default]
  --head             Inspect the most recent commit (git diff HEAD~1)
  -o, --output       Write the generated PR narrative to a file
  -h, --help         Show this help message

Examples:
  npx git-narrate
  npx git-narrate --head -o PR_DESCRIPTION.md
`);
}

if (args.includes('-h') || args.includes('--help')) {
  showHelp();
  process.exit(0);
}

const outputIndex = args.findIndex(a => a === '-o' || a === '--output');
const outputFile = outputIndex !== -1 ? args[outputIndex + 1] : null;

let diffCommand = 'git diff --cached';
if (args.includes('--head')) {
  diffCommand = 'git diff HEAD~1';
}

let rawDiff = '';
try {
  rawDiff = execSync(diffCommand, { encoding: 'utf-8', stdio: ['pipe', 'pipe', 'ignore'] });
} catch {
  // If no staged diff, attempt unstaged diff
  try {
    rawDiff = execSync('git diff', { encoding: 'utf-8' });
  } catch {
    rawDiff = '';
  }
}

if (!rawDiff.trim()) {
  console.log('No Git diff detected. Stage changes with `git add <files>` first or pass `--head`.');
  process.exit(0);
}

const narrative = synthesizeNarrative(rawDiff);

if (outputFile) {
  fs.writeFileSync(outputFile, narrative, 'utf-8');
  console.log(`PR narrative successfully written to: ${outputFile}`);
} else {
  console.log(narrative);
}
