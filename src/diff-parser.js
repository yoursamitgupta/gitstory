/**
 * Parses unified git diff output into structured file change metadata.
 */

export function parseGitDiff(rawDiff) {
  if (!rawDiff || typeof rawDiff !== 'string') {
    return { files: [], totalAdditions: 0, totalDeletions: 0 };
  }

  const files = [];
  const fileChunks = rawDiff.split(/^diff --git /m).filter(Boolean);

  let totalAdditions = 0;
  let totalDeletions = 0;

  for (const chunk of fileChunks) {
    const lines = chunk.split('\n');
    const headerLine = lines[0] || '';
    const match = headerLine.match(/a\/(.*?)\s+b\/(.*)/);

    const filePath = match ? match[2] : headerLine.split(' ').pop();
    let additions = 0;
    let deletions = 0;
    const addedImports = [];
    const modifiedSymbols = [];

    for (const line of lines) {
      if (line.startsWith('+') && !line.startsWith('+++')) {
        additions++;
        totalAdditions++;
        const trimmed = line.slice(1).trim();
        if (trimmed.startsWith('import ') || trimmed.startsWith('from ')) {
          addedImports.push(trimmed);
        } else if (
          trimmed.startsWith('function ') ||
          trimmed.startsWith('export function ') ||
          trimmed.startsWith('class ') ||
          trimmed.startsWith('def ')
        ) {
          modifiedSymbols.push(trimmed);
        }
      } else if (line.startsWith('-') && !line.startsWith('---')) {
        deletions++;
        totalDeletions++;
      }
    }

    const category = categorizeFile(filePath);

    files.push({
      filePath,
      category,
      additions,
      deletions,
      addedImports,
      modifiedSymbols
    });
  }

  return {
    files,
    totalAdditions,
    totalDeletions
  };
}

export function categorizeFile(filePath) {
  const lower = filePath.toLowerCase();
  if (lower.includes('test') || lower.endsWith('.spec.js') || lower.endsWith('.test.ts')) {
    return 'Testing';
  }
  if (lower.endsWith('.md') || lower.includes('docs/')) {
    return 'Documentation';
  }
  if (lower.includes('api/') || lower.includes('routes') || lower.includes('server')) {
    return 'API / Backend';
  }
  if (lower.includes('ui/') || lower.includes('components') || lower.endsWith('.tsx') || lower.endsWith('.css')) {
    return 'Frontend / UI';
  }
  if (lower.includes('models') || lower.includes('schema') || lower.includes('db')) {
    return 'Data / Database';
  }
  return 'Core Logic';
}
