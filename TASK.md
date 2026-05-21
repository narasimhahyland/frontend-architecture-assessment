# TASK — "Property Insights" Mini-Feature

> **Time-box:** 2–3 hours for take-home / 60–75 min for a live pairing session.
> Quality of design **matters more** than completeness of features.

## Context

You are joining the architecture team of a cloud-native, LLM-powered web application that helps property managers analyze and validate large property datasets. The backend is a set of .NET microservices on Azure (AKS). Your job in this exercise is to build a small Angular feature that will become the **reference pattern** the rest of the frontend team copies.

## The feature

Build a **"Property Insights"** module with three screens:

### 1. Property List (`/properties`)
- Loads a list of properties from `mock-api/properties.json` (use `HttpClient` against a local asset, or wire a fake in-memory backend — your call).
- Supports **server-style** paging, sorting (by `name`, `units`, `occupancy`), and a **debounced search** on `name`/`city`.
- Each row links to the detail page.

### 2. Property Detail (`/properties/:id`)
- Shows property metadata, a list of units, and an **"Ask AI" panel**.
- The "Ask AI" panel:
  - Takes a free-text question.
  - Calls a **fake LLM service** (`LlmService`) that you implement — it should *simulate* a streaming response (e.g. RxJS interval emitting tokens) and expose a clean API the UI consumes.
  - Renders the streamed answer progressively and supports **cancel**.

### 3. Validation Report (`/properties/:id/validation`)
- Reads the property's units, runs a **pluggable rule engine** in the browser, and renders a report (errors / warnings / info).
- Ship at least **3 rules** (e.g. `occupancy <= 100%`, `rent > 0`, `leaseEnd > leaseStart`).
- The rule engine must be **open for extension, closed for modification** — adding a new rule should not require editing the engine.

## Required cross-cutting concerns

- **State management:** pick one (Signals + services, NgRx, NGXS, or Component Store) and justify it in `SOLUTION.md`.
- **HTTP layer:** a single typed `ApiClient` with an interceptor for auth header + error normalization + correlation-id.
- **Error handling:** a global error boundary + per-feature error UX.
- **Loading / empty / error states** for every async surface.
- **Accessibility:** keyboard navigation, ARIA labels, and contrast for the AI panel and the list.
- **i18n-ready** strings (don't hard-code English in templates — use a `t()` pipe or `@angular/localize`).
- **Testing:** at least **5 meaningful tests** — a mix of component, service, and rule-engine unit tests.

## Stretch goals (only if time permits)

- Virtual scrolling on the list (`@angular/cdk/scrolling`).
- Optimistic UI for a "save note" action on the detail page.
- A second LLM provider implementation behind the same `LlmService` interface (show the Strategy pattern).
- A simple **architecture fitness test** (e.g. lint rule or unit test that fails if a feature module imports from another feature module).

## What we will evaluate

See `ARCHITECTURE.md` for the full rubric. In short:

1. **Folder & module architecture** — separation of `core`, `shared`, `features`, `data-access`, `ui`.
2. **Dependency direction** — features depend on shared/core, never the reverse.
3. **Abstractions** — `LlmService` and rule engine are interfaces, not concrete classes leaking into components.
4. **Reactive style** — appropriate use of signals / RxJS, no manual subscriptions in components without cleanup.
5. **Change detection** — `OnPush` everywhere, no `any`, strict mode honored.
6. **Testability** — DI used for everything that crosses a boundary.
7. **Readability** — small components, clear names, no dead code.
8. **Documentation** — a `SOLUTION.md` explaining trade-offs.

## What we will NOT evaluate

- Pixel-perfect visual design (a clean, usable layout is enough).
- Real authentication.
- Real backend wiring — the mock JSON is fine.
