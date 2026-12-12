# Architecture — GitStory

## System Flow

```mermaid
flowchart LR
    Staged_Git_Diff --> Layer_Classifier --> Mermaid_PR_Summary
```

## Deterministic Execution & Failure Modes
- Designed for local-first, low-latency deterministic execution with zero hidden network dependencies.
- Invalid inputs fail closed or return explicit structured error states without crashing the host pipeline.
