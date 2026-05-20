# Contributing to SocietyWheels

This document defines the development workflow that **must be followed for every change** made to this project — no exceptions.

---

## 1. 📋 Implementation Plan First

Before writing any code, an implementation plan must be created or updated.

- Every non-trivial change (feature, refactor, architectural decision) requires a **written plan** reviewed before execution.
- Plans document: what changes, why, which files are affected, and a verification strategy.
- Trivial one-liners (typo fixes, comment changes) are exempt.

**No code is written before the plan is approved.**

---

## 2. 🔀 Git Commit Conventions

Every commit must follow [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>: <short description>
```

### Commit Types

| Type | When to Use |
|------|-------------|
| `feat` | A new feature or module |
| `fix` | A bug fix |
| `refactor` | Code restructure with no behavior change |
| `chore` | Config changes, dependency updates, tooling |
| `docs` | Documentation only changes |
| `style` | CSS / formatting changes |
| `test` | Adding or updating tests |
| `perf` | Performance improvements |

### Examples

```bash
git commit -m "feat: add POST /api/bookings endpoint"
git commit -m "fix: correct total cost calculation for daily rentals"
git commit -m "refactor: split App.jsx into separate page components"
git commit -m "chore: set up monorepo root package.json with concurrently"
git commit -m "docs: add server module README"
git commit -m "style: extract CSS string from App.jsx into index.css"
```

### Rules
- Commits are **atomic** — one logical change per commit.
- Never batch unrelated changes into a single commit.
- Always commit after completing each step in the implementation plan.

---

## 3. 📁 Module READMEs

Every major module/directory in this project must have its own `README.md`.

### Required READMEs

| Module | Path | Status |
|--------|------|--------|
| Root / Project | `README.md` | ✅ Exists |
| Client (Frontend) | `client/README.md` | 🔜 Pending |
| Server (Backend) | `server/README.md` | 🔜 Pending |
| API Routes | `server/src/routes/README.md` | 🔜 Pending |
| Components | `client/src/components/README.md` | 🔜 Pending |
| Pages | `client/src/pages/README.md` | 🔜 Pending |
| Services | `client/src/services/README.md` | 🔜 Pending |

### What Each Module README Must Include

```markdown
# [Module Name]

## Purpose
What this module does and why it exists.

## Structure
Files/folders in this module and what each does.

## Key Decisions
Architecture/design decisions made and why.

## How to Update
Instructions for adding new items to this module.

## Last Updated
Date and what changed.
```

### ⚠️ Update Reminder
After any change to a module, you will be reminded to update that module's `README.md`. Do not close the task without doing so.

---

## 4. 🔁 Workflow Summary

```
1. Understand the change needed
2. Create / update implementation_plan.md
3. Get approval
4. Execute the plan step-by-step
5. Commit each logical step
6. Update relevant module README(s)
7. Done ✓
```

---

## 5. 📌 Branch Strategy (for future)

When the project grows:

- `main` — stable, production-ready code
- `feat/<name>` — new features
- `fix/<name>` — bug fixes
- `refactor/<name>` — structural improvements

For now, working directly on `main` is acceptable during initial architecture setup.
