# GitStory (`gitstory`)

Automated architectural summaries and visual Mermaid sequence/flowchart diagrams for Git pull requests.

## Usage

```bash
# Analyze currently staged changes
npx gitstory

# Analyze the most recent commit and save to PR description file
npx gitstory --head -o PR_DESCRIPTION.md
```

## Features

- Zero runtime dependencies
- Automatically infers architectural layers (API, Frontend, Database, Logic)
- Emits rendered Mermaid flowcharts illustrating module interactions
- Summarizes additions, deletions, and impacted symbols
- Generates reviewer validation checklists

## License

MIT (c) Amit Gupta
