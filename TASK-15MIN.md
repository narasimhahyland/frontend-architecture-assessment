# 15-Minute Angular 17 Coding Task

> **Time-box: 15 minutes.**
> Write real, runnable Angular 17 code in this repo. Talk through your choices as you go.

## What to build

A single page at the route **`/properties`** that:

1. Loads the list from `mock-api/properties.json` (use `HttpClient` against the asset).
2. Shows each property as: **name, city, state, units, occupancy %**.
3. Has a **search box** that filters the list by `name` or `city`.
4. Handles **loading** and **error** states (a simple text message is fine).

## Angular 17 conventions we expect

- **Standalone component** (no `NgModule`).
- **Signals** for state (`signal()`, `computed()`).
- **New control flow** — `@for`, `@if`, `@empty`.
- **`ChangeDetectionStrategy.OnPush`**.
- **`inject()`** instead of constructor injection.
- **Typed model** — define a `Property` interface, no `any`.

## Where to put your code

```
src/app/features/properties/
├── property.model.ts
├── property.service.ts
└── property-list.component.ts
```

Wire the route in `src/app/app.routes.ts` with `loadComponent`.

## How to run

```bash
npm install
npm start    # http://localhost:4200/properties
```

The mock JSON is already served from `public/mock-api/properties.json`, so call:

```ts
this.http.get<{ properties: Property[] }>('/mock-api/properties.json')
```

## What we score (10 points)

| Standalone + signals + new control flow used correctly | 3 |
| Typed `Property` model, no `any` | 2 |
| Service owns HTTP (no `HttpClient` in component) | 2 |
| `OnPush` + clean reactive search (computed signal) | 2 |
| Loading / error / empty UX | 1 |

## We do NOT score

- Styling or visual polish.
- Tests (mention what you'd test verbally).
- Routing beyond the one `/properties` route.

## If you finish early

Tell us how you'd extend this to support paging, sorting, and a detail page — no need to code it.
