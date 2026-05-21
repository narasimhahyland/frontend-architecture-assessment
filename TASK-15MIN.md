# 15-Minute Refactor Task

> **Time-box: 15 minutes.** Quality of refactor > number of features.
> You may pair-program out loud — we want to hear your reasoning.

## The situation

A junior developer on your team committed `src/app/legacy/bad-property-list.component.ts`. It "works" but it is the kind of component that, copy-pasted 20 times across the codebase, will sink the project.

Your job is to **refactor it** so it is the code you'd want every other engineer on the team to copy.

## What you must do (in 15 min)

1. **Identify the smells** out loud as you read the file (we are listening).
2. **Refactor** the component into a clean structure. You decide the layering — typical good answers include:
   - A `PropertyService` (or signal-store / facade) that owns data fetching.
   - A smart container component + a dumb presentational component.
   - Strict typing — no `any`.
   - Proper change detection, subscription, and error / loading states.
3. **Briefly say** what tests you would add (you don't have to write them).

## What you do NOT need to do

- Add styling, animations, or new features.
- Wire a real backend — the mock JSON in `mock-api/properties.json` is fine.
- Achieve a passing `npm test` — pseudocode is acceptable if time runs out.

## How we score (10 points)

| Smell-spotting (verbal) | 3 |
| Separation of concerns (smart/dumb, service) | 3 |
| TypeScript hygiene & reactive patterns | 2 |
| Loading / error / empty UX states | 1 |
| Communication of trade-offs | 1 |

## Tip

If you are running out of time, **say what you would do next** rather than rushing bad code in. We hire architects for judgement, not typing speed.
