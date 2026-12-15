# GitStory (`gitstory`)

**Convert Git diffs into architectural PR summaries, layer tables, and Mermaid flowcharts—100% locally, with zero dependencies.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](package.json)

## The Problem

Opening a 30-file Pull Request with a blank description (or worse, *"minor fixes"*) is a reliable way to ensure your review sits untouched for three days.

Nobody wants to manually map changed files to architectural layers and hand-draw Mermaid diagrams for every PR—and plenty of teams cannot paste proprietary source diffs into a third-party cloud LLM wrapper. **GitStory** parses your local `git diff` deterministically with zero runtime dependencies and prints a structured, reviewer-ready PR narrative in milliseconds.

## 60-Second Quickstart

**Requirements:** Node.js `>= 18.0.0` and `git`.

```bash
# Analyze staged changes (git diff --cached; falls back to unstaged git diff)
npx gitstory

# Analyze the most recent commit (git diff HEAD~1) and write to a file
npx gitstory --head -o PR_DESCRIPTION.md
```

Both `gitstory` and `git-narrate` are exposed as CLI binaries.

### CLI Options

| Flag | Description |
| :--- | :--- |
| `--staged` | Inspect staged changes (`git diff --cached`) *(default)* |
| `--head` | Inspect the most recent commit (`git diff HEAD~1`) |
| `-o, --output <file>` | Write the generated Markdown narrative to a file |
| `-h, --help` | Display usage help |

Run tests from a local clone:

```bash
git clone https://github.com/yoursamitgupta/gitstory.git
cd gitstory
npm test
```

## How It Works

1. **Unified Diff Parsing ([src/diff-parser.js](src/diff-parser.js)):** Parses `git diff` hunks to extract changed file paths, per-file `+`/`-` line counts, added imports, and modified functions/classes.
2. **Architectural Layer Classification:** Maps every modified file into its architectural tier:
   - `API / Backend` (`api/`, `routes`, `server`)
   - `Frontend / UI` (`ui/`, `components`, `.tsx`, `.css`)
   - `Data / Database` (`models`, `schema`, `db`)
   - `Testing` (`test`, `.spec.js`, `.test.ts`)
   - `Documentation` (`.md`, `docs/`)
   - `Core Logic` (default)
3. **Narrative & Mermaid Synthesis ([src/narrator.js](src/narrator.js)):** Emits a GitHub-ready Markdown PR description containing:
   - **Architectural Overview** (file count and total `+`/`-` delta)
   - **Component Flow Diagram** (Mermaid `flowchart` across impacted tiers)
   - **Impacted Files Table** grouped with per-file diff stats
   - **Reviewer Checklist** for structured sign-off
4. **Zero-Egress by Design:** No API keys, no network calls, no third-party dependencies.

## Documentation & Governance

- [Architecture](ARCHITECTURE.md) — system flow and deterministic failure modes
- [Security](SECURITY.md) — zero-egress posture and vulnerability disclosure
- [Contributing](CONTRIBUTING.md) — development and PR guidelines
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [License](LICENSE) — MIT
