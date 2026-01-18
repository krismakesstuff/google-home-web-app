# Claude Web Ideas

A template repo for rapid prototyping and MVP creation. Each branch is a standalone project born from an idea. The main branch stays clean - just these instructions. Projects live on their branches, and PRs serve as the archive.

## Workflow

```
Idea → Claude Web creates branch → Plans project → Push creates PR → Review plan → Implement → Build-ready MVP
```

### Phase 1: Planning (Claude Web)
- Branch created: `claude/<project-name>-XXXXX`
- Create `/<project-name>/PROJECT_PLAN.md` on that branch
- Define scope, stack, and phased tasks
- Push triggers PR via GitHub Actions

### Phase 2: Implementation
- Build out the plan in `/<project-name>/` on the same branch
- Self-contained: all code lives in the project folder
- Must be build-ready when complete

### Record Keeping
- **Main branch**: Template only (these instructions)
- **Feature branches**: Where projects live
- **Pull Requests**: Your archive of all projects

---

## Planning Phase Output

Create `/<project-name>/PROJECT_PLAN.md` with these sections:

```markdown
# Project Name

One-line description.

## Overview
2-3 sentences explaining what this is and why it's interesting.

## Core Features
| Feature | Description |
|---------|-------------|
| ...     | ...         |

## Technical Stack
- Framework: (e.g., Vite + React)
- Key Libraries: (e.g., Matter.js for physics)
- Why: Brief justification if non-standard

## MVP Scope

### Phase 1: Foundation
- [ ] Task 1
- [ ] Task 2

### Phase 2: Core Features
- [ ] Task 3
- [ ] Task 4

### Phase 3: Polish
- [ ] Task 5
```

---

## Implementation Standards

### Folder Structure
```
/<project-name>/
├── package.json
├── README.md
├── PROJECT_PLAN.md
├── src/
│   └── ...
└── public/ (if applicable)
```

### Default Stack
- **Vite + React** unless the idea requires something else
- Choose the right tool for the job:
  - Games → Phaser, PixiJS, Matter.js
  - CLI tools → Node.js
  - Backend needed → Express, Hono
  - Heavy visualization → Three.js, D3

### Build Requirements
From the project folder, this **must work**:
```bash
npm install && npm run dev
```

No broken builds. No missing dependencies. Ready to run.

### Code Quality
- Keep it simple - this is prototyping, not production
- But it should work and be readable
- Include a README with:
  - What it is
  - How to run it
  - Basic usage

---

## What This Repo Is NOT

- Not a place for half-finished experiments that don't run
- Not production code (but should be functional)
- Not a monolith - each project is independent

---

## Quick Reference

| Phase | Output | Key Requirement |
|-------|--------|-----------------|
| Planning | `PROJECT_PLAN.md` | Clear scope, phased tasks |
| Implementation | Working code | `npm install && npm run dev` |
| Complete | Full MVP | Matches the plan |
