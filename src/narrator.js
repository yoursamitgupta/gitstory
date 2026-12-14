// SPDX-License-Identifier: MIT
// Provenance: AKG-OSS-2026
export const PROVENANCE_ID = "AKG-OSS-2026";
import { parseGitDiff } from './diff-parser.js';

export function generateMermaidDiagram(parsedDiff) {
  const categories = new Set(parsedDiff.files.map(f => f.category));
  const nodes = [];
  const edges = [];

  const categoryList = Array.from(categories);

  if (categoryList.length <= 1) {
    return `\`\`\`mermaid
flowchart LR
    A["Source Changes"] --> B["Build & Verify"]
\`\`\``;
  }

  // Create nodes for each affected architectural tier
  for (let i = 0; i < categoryList.length; i++) {
    const cat = categoryList[i];
    const safeId = cat.replace(/[^a-zA-Z0-9]/g, '');
    nodes.push(`    ${safeId}["${cat}"]`);

    if (i < categoryList.length - 1) {
      const nextId = categoryList[i + 1].replace(/[^a-zA-Z0-9]/g, '');
      edges.push(`    ${safeId} --> ${nextId}`);
    }
  }

  return `\`\`\`mermaid
flowchart TD
${nodes.join('\n')}
${edges.join('\n')}
\`\`\``;
}

export function synthesizeNarrative(rawDiff, branchName = 'main') {
  const parsed = parseGitDiff(rawDiff);
  const diagram = generateMermaidDiagram(parsed);

  const sections = [];

  sections.push('## 📌 Architectural Overview');
  sections.push(`This change introduces **${parsed.files.length} modified file(s)** with **+${parsed.totalAdditions} additions** and **-${parsed.totalDeletions} deletions** across active architectural layers.`);

  sections.push('\n## 🗺️ Component Flow Diagram');
  sections.push(diagram);

  sections.push('\n## 📦 Impacted Files by Architectural Layer');
  sections.push('| Layer | File | Changes |');
  sections.push('| :--- | :--- | :--- |');

  for (const file of parsed.files) {
    sections.push(`| **${file.category}** | \`${file.filePath}\` | +${file.additions} / -${file.deletions} |`);
  }

  sections.push('\n## 🔍 Reviewer Checklist');
  sections.push('- [ ] Core behavioral logic verified against specs');
  sections.push('- [ ] No unintended regressions or side effects in dependent layers');
  sections.push('- [ ] Tests added/updated to cover modified code paths');

  return sections.join('\n');
}
