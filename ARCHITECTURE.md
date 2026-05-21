# ARCHITECTURE — Constraints, Guard-rails & Rubric

## Required folder structure (you may extend, not collapse)

```
src/app/
├── core/              # singletons: auth, http, logger, error-handler, interceptors
│   ├── http/
│   ├── error/
│   └── config/
├── shared/            # reusable dumb components, pipes, directives, types
│   ├── ui/
│   └── pipes/
├── features/
│   ├── properties/
│   │   ├── data-access/    # services, stores, models, mappers, adapters
│   │   ├── feature-list/   # routed smart component
│   │   ├── feature-detail/
│   │   ├── feature-validation/
│   │   └── ui/             # presentational components for this feature
│   └── ai/
│       ├── data-access/    # LlmService + implementations
│       └── ui/             # ai-panel, streaming-answer
└── app.routes.ts      # lazy-loads feature routes
```

## Architectural rules (non-negotiable)

1. **Lazy load every feature** via `loadChildren` / `loadComponent`.
2. **Standalone components only.** No `NgModule`s for features.
3. `core/*` is imported **only** by `AppComponent` / providers; never by features directly.
4. `shared/*` must be **stateless and presentational**. No HTTP, no router navigation.
5. `features/<x>` may import from `core` and `shared`, **never** from `features/<y>`.
6. All HTTP goes through `core/http/api-client.service.ts`. No raw `HttpClient` in components.
7. All external integrations (LLM, storage, telemetry) are exposed as **interfaces** (`abstract class` or `InjectionToken`) with at least one concrete implementation.
8. `ChangeDetectionStrategy.OnPush` on every component.
9. Strict TypeScript — **no `any`**, no `// @ts-ignore`.
10. ESLint must pass: `npm run lint` (add `@angular-eslint` if missing).

## Quality attributes we care about (rank-order them in `SOLUTION.md`)

- Maintainability
- Testability
- Performance (initial load + interaction)
- Accessibility
- Security (LLM prompt-injection, XSS in streamed content)
- Scalability of the codebase (team of 20 engineers, 5 squads)

## Scoring rubric (out of 50)

| Area | Weight | What "great" looks like |
|---|---|---|
| Folder & dependency architecture | 10 | Clean layering, fitness test included |
| Abstractions & patterns | 8 | Strategy/Adapter/Facade used purposefully, not cargo-culted |
| State management & reactivity | 6 | Right tool for the job, justified in SOLUTION.md |
| LLM integration design | 6 | Pluggable provider, streaming, cancel, error & rate-limit handling |
| Rule engine extensibility | 5 | Open/Closed, declarative rule registration |
| Testing | 5 | Meaningful assertions, not just snapshots |
| Accessibility & UX states | 4 | Loading/empty/error/success on every async surface |
| Performance | 3 | OnPush, trackBy, lazy routes, virtual scroll where relevant |
| Code quality & TypeScript hygiene | 3 | No `any`, strict mode, ESLint clean |

## Deliverables

- Working `npm install && npm start`.
- `npm test` passes.
- `SOLUTION.md` with:
  - Architecture diagram (ASCII or Mermaid is fine).
  - Key design decisions and trade-offs.
  - What you'd do next with another 1 day / 1 week.
  - Honest list of what's incomplete and why.

## Anti-patterns we'll dock you for

- Components calling `HttpClient` directly.
- `subscribe()` in components without `takeUntilDestroyed` or async pipe.
- Business logic inside templates.
- Shared module that re-exports everything (a.k.a. "the dumping ground").
- Mutating state in place inside a store.
- Using `any` to silence the compiler.
- Hard-coded strings, magic numbers, no constants file.
- Mixing `NgModule` and standalone APIs without reason.
