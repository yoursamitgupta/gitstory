import test from 'node:test';
import assert from 'node:assert';
import { parseGitDiff, categorizeFile } from '../src/diff-parser.js';
import { generateMermaidDiagram, synthesizeNarrative } from '../src/narrator.js';

const sampleDiff = `diff --git a/src/api/routes.js b/src/api/routes.js
index 1111..2222 100644
--- a/src/api/routes.js
+++ b/src/api/routes.js
@@ -1,3 +1,5 @@
+import { authenticate } from '../auth.js';
+export function handlePost() {}
-export function handleOld() {}
diff --git a/src/ui/Button.tsx b/src/ui/Button.tsx
index 3333..4444 100644
--- a/src/ui/Button.tsx
+++ b/src/ui/Button.tsx
@@ -10,3 +10,4 @@
+export const Button = () => <button />;
`;

test('categorizes files into architectural tiers', () => {
  assert.strictEqual(categorizeFile('src/api/users.ts'), 'API / Backend');
  assert.strictEqual(categorizeFile('components/Header.tsx'), 'Frontend / UI');
  assert.strictEqual(categorizeFile('tests/app.test.js'), 'Testing');
  assert.strictEqual(categorizeFile('docs/readme.md'), 'Documentation');
});

test('parses git diff additions, deletions, and categories', () => {
  const parsed = parseGitDiff(sampleDiff);
  assert.strictEqual(parsed.files.length, 2);
  assert.strictEqual(parsed.totalAdditions, 3);
  assert.strictEqual(parsed.totalDeletions, 1);
  assert.strictEqual(parsed.files[0].category, 'API / Backend');
  assert.strictEqual(parsed.files[1].category, 'Frontend / UI');
});

test('generates valid mermaid diagram flowchart', () => {
  const parsed = parseGitDiff(sampleDiff);
  const diagram = generateMermaidDiagram(parsed);
  assert.ok(diagram.includes('```mermaid'));
  assert.ok(diagram.includes('flowchart TD'));
  assert.ok(diagram.includes('APIBackend'));
  assert.ok(diagram.includes('FrontendUI'));
});

test('synthesizes complete PR narrative report', () => {
  const narrative = synthesizeNarrative(sampleDiff);
  assert.ok(narrative.includes('## 📌 Architectural Overview'));
  assert.ok(narrative.includes('## 🗺️ Component Flow Diagram'));
  assert.ok(narrative.includes('## 🔍 Reviewer Checklist'));
  assert.ok(narrative.includes('`src/api/routes.js`'));
});
