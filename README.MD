# bmad-copilot-agents

> Fix for BMad Method v6.1+ — restores agent dropdown in GitHub Copilot

## The Problem

Since **BMad Method v6.1**, the installer no longer generates `.agent.md` files for GitHub Copilot.  
Result: you install BMad, follow every step correctly — and the agents (Mary, John, Winston, Amelia...) simply don't appear in the Copilot agent dropdown.

This is a breaking change introduced in [v6.1.0](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/CHANGELOG.md) when BMad migrated to a "skills-only" architecture. The skills work — but the agents are invisible in the UI.

## The Fix

A single Node.js script that reads BMad's own `agent-manifest.csv` and generates the missing `.agent.md` files automatically.

No dependencies. No configuration. Just run it.

## Usage

```bash
# Step 1 — Install BMad as usual
npx bmad-method install

# Step 2 — Download and run the fix
curl -fsSL https://raw.githubusercontent.com/michel-flexcode/bmad-copilot-agents/main/bmad-gen-agents.js | node

# Step 3 — Reload VS Code
# Ctrl+Shift+P → "Reload Window"
```

Or copy `bmad-gen-agents.js` into your project folder and run:

```bash
node bmad-gen-agents.js
```

## What it generates

The script creates `.github/agents/*.agent.md` for every agent in your BMad installation:

| Agent file | Persona |
|---|---|
| `bmad-agent-analyst.agent.md` | Mary — Business Analyst |
| `bmad-agent-pm.agent.md` | John — Product Manager |
| `bmad-agent-architect.agent.md` | Winston — Architect |
| `bmad-agent-dev.agent.md` | Amelia — Developer |
| `bmad-agent-ux-designer.agent.md` | Sally — UX Designer |
| `bmad-agent-tech-writer.agent.md` | Paige — Technical Writer |
| `bmad-cis-agent-brainstorming-coach.agent.md` | Carson — Brainstorming Coach |
| `bmad-cis-agent-creative-problem-solver.agent.md` | Dr. Quinn — Problem Solver |
| `bmad-cis-agent-design-thinking-coach.agent.md` | Maya — Design Thinking |
| `bmad-cis-agent-innovation-strategist.agent.md` | Victor — Innovation Strategist |
| `bmad-cis-agent-presentation-master.agent.md` | Caravaggio — Presentation Master |
| `bmad-cis-agent-storyteller.agent.md` | Sophia — Storyteller |
| `bmad-agent-tea.agent.md` | Murat — Test Architect |

The list adapts automatically to whichever modules you installed.

## Compatibility

| BMad version | Status |
|---|---|
| v6.0.x | Not needed (agents generated natively) |
| v6.1.x → v6.3.x | ✅ This fix applies |
| v6.4+ | Unknown — test and open an issue |

## Requirements

- Node.js v16+
- BMad Method v6.1+ already installed in the project

## License

MIT
