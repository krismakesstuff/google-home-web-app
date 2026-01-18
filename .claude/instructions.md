# Claude Code Instructions

You are working in a rapid prototyping repo. Each project gets its own branch. The main branch is just this template - keep it clean.

## Your Role

### If Starting a New Project (Planning Phase)
You're on a new branch (`claude/<project-name>-XXXXX`):
1. Create a project folder at `/<project-name>/`
2. Create `/<project-name>/PROJECT_PLAN.md` following the template in `/CLAUDE_INSTRUCTIONS.md`
3. Focus on clear scope and phased tasks
4. Don't implement yet - just plan
5. Push to trigger PR creation

### If Implementing an Existing Plan
You're on an existing project branch:
1. Find the `PROJECT_PLAN.md` in the project folder
2. Check off tasks as you complete them
3. Keep all code in the project folder (self-contained)
4. Ensure `npm install && npm run dev` works before considering it done

## Key Principles

- **Self-contained**: Each project folder is independent
- **Build-ready**: Code must run without errors
- **Scope discipline**: Build what's in the plan, not more
- **Right tool for the job**: Default Vite + React, but use appropriate stack for the idea

## Default Stack Decision Tree

```
Is it a game?
  → Yes: Vite + React + Phaser/PixiJS/Matter.js
  → No: Continue...

Does it need a backend?
  → Yes: Add Express/Hono
  → No: Continue...

Is it a CLI tool?
  → Yes: Node.js + Commander/Yargs
  → No: Vite + React (default)
```

## Quality Bar

- Must run: `npm install && npm run dev`
- Must have: README.md explaining what it is and how to use it
- Should be: Clean enough that someone else could understand it
- Should not be: Over-engineered or premature optimization
