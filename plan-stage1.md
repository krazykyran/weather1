# Weather1 — Stage 1 Plan

## Goal

Turn the current Angular scaffold into a navigable weather app shell with five pages, working routing, a responsive Material side navigation bar, and an Australia-focused weather map on the Home page.

---

## Current State

| Area | Status |
|------|--------|
| Pages | `Home`, `Map`, `Dashboard`, `About` exist as placeholders; not routed |
| Routing | `app.routes.ts` is empty |
| Navigation | `MainNavComponent` exists but is not used in `App`; links are `href="#"` placeholders |
| Root template | Default Angular welcome screen still shown |
| Weather / map | No map library, no weather data, no services |

---

## Stage 1 Deliverables

### 1. Page structure

Replace the current page set with:

| Route | Component | Purpose (Stage 1) |
|-------|-----------|-------------------|
| `/` | `Home` | Weather map centred on Australia |
| `/reports` | `Reports` | Placeholder page ("Reports works!") |
| `/alerts` | `Alerts` | Placeholder page ("Alerts works!") |
| `/about` | `About` | Placeholder page (keep existing) |
| `/settings` | `Settings` | Placeholder page ("Settings works!") |

**Remove** unused pages from Stage 1 scope:

- `src/app/pages/map/` — delete (map moves to Home)
- `src/app/pages/dashboard/` — delete (replaced by Reports)

**Create** new pages:

- `src/app/pages/reports/`
- `src/app/pages/alerts/`
- `src/app/pages/settings/`

Use Angular CLI or match existing standalone component conventions (`*.ts`, `*.html`, `*.css`, `*.spec.ts`).

---

### 2. Fix routing

**File:** `src/app/app.routes.ts`

```typescript
export const routes: Routes = [
  { path: '', component: Home, title: 'Home' },
  { path: 'reports', component: Reports, title: 'Reports' },
  { path: 'alerts', component: Alerts, title: 'Alerts' },
  { path: 'about', component: About, title: 'About' },
  { path: 'settings', component: Settings, title: 'Settings' },
  { path: '**', redirectTo: '' },
];
```

**File:** `src/app/app.config.ts`

- Add `provideHttpClient()` if any map tiles or weather overlays are fetched over HTTP in Stage 1.

**File:** `src/app/app.html` / `src/app/app.ts`

- Remove the default Angular welcome placeholder content.
- Render only `<app-main-nav />` (or equivalent shell) so all pages share the layout.

---

### 3. Fix side navigation bar

**File:** `src/app/main-nav/main-nav.component.html`

- Replace placeholder `href="#"` links with `routerLink` / `routerLinkActive`.
- Add a `<router-outlet />` inside `mat-sidenav-content` (below the toolbar) for page content.
- Nav items and icons:

| Label | Route | Material icon |
|-------|-------|---------------|
| Home | `/` | `home` |
| Reports | `/reports` | `assessment` |
| Alerts | `/alerts` | `warning` |
| About | `/about` | `info` |
| Settings | `/settings` | `settings` |

**File:** `src/app/main-nav/main-nav.component.ts`

- Import `RouterLink`, `RouterLinkActive`, and `RouterOutlet`.
- Keep existing responsive sidenav behaviour (`BreakpointObserver`, handset overlay mode).

**File:** `src/app/main-nav/main-nav.component.spec.ts`

- Update test setup to use `imports: [MainNavComponent]` (standalone) instead of `declarations`.
- Provide `provideRouter(routes)` or a minimal test route table.

**Optional polish (Stage 1):**

- Highlight active nav item via `routerLinkActive="active"` and a small CSS rule.
- Close sidenav on mobile after navigation (`(click)="drawer.close()"` on handset).

---

### 4. Home page — weather map of Australia

#### Map library

Use **Leaflet** with **OpenStreetMap** tiles for Stage 1:

- Lightweight, no API key required for base map.
- Good fit for an embedded Australia-centred map.
- Packages: `leaflet`, `@types/leaflet`.

Add Leaflet CSS to `angular.json` styles array:

```json
"node_modules/leaflet/dist/leaflet.css"
```

#### Component approach

**File:** `src/app/pages/home/home.ts`

- Use `AfterViewInit` to initialise the map on a container element (`#map`).
- Centre on Australia: `[-25.27, 133.77]`, zoom `4`–`5`.
- Set `minZoom` / `maxBounds` to keep focus on Australia and nearby region.
- Call `map.invalidateSize()` after init if the container is inside a flex/sidenav layout.
- Implement `OnDestroy` to call `map.remove()` and avoid leaks.

**File:** `src/app/pages/home/home.html`

```html
<div id="map" class="weather-map" role="img" aria-label="Weather map of Australia"></div>
```

**File:** `src/app/pages/home/home.css`

- Map fills available viewport below toolbar: `height: calc(100vh - 64px)` (adjust for Material toolbar height).
- `width: 100%`.

#### Weather overlay (Stage 1 scope)

Stage 1 minimum: **interactive base map of Australia** with a clear title or caption indicating it is the weather map view.

Stage 1 stretch (if time permits, still no backend required):

- Add a static or WMS weather radar overlay (e.g. BoM / RainViewer free tile layer) **or**
- Place a few hard-coded marker pins with sample temperature labels to demonstrate "weather on map" before a real API is wired in Stage 2.

Document chosen overlay in code comments; defer full live weather data to Stage 2.

---

## Implementation Order

1. **Restructure pages** — create Reports, Alerts, Settings; remove Map and Dashboard.
2. **Wire routes** — define route table and wildcard redirect.
3. **Integrate shell** — replace `App` template with `MainNavComponent`; add `<router-outlet>` inside nav content.
4. **Fix side nav links** — `routerLink`, icons, active state, mobile close behaviour.
5. **Install Leaflet** — npm install, add CSS to build config.
6. **Build Home map** — init Leaflet map centred on Australia; style full-height container.
7. **Update tests** — fix `MainNavComponent` spec; add basic Home map container test; add specs for new pages.
8. **Manual QA** — verify all five routes, responsive sidenav, map renders and resizes.

---

## Files to Change

| Action | Path |
|--------|------|
| Modify | `src/app/app.html` |
| Modify | `src/app/app.ts` |
| Modify | `src/app/app.routes.ts` |
| Modify | `src/app/app.config.ts` (if HTTP needed) |
| Modify | `src/app/main-nav/main-nav.component.ts` |
| Modify | `src/app/main-nav/main-nav.component.html` |
| Modify | `src/app/main-nav/main-nav.component.css` |
| Modify | `src/app/main-nav/main-nav.component.spec.ts` |
| Modify | `src/app/pages/home/home.ts` |
| Modify | `src/app/pages/home/home.html` |
| Modify | `src/app/pages/home/home.css` |
| Modify | `src/app/pages/home/home.spec.ts` |
| Keep | `src/app/pages/about/*` |
| Create | `src/app/pages/reports/*` |
| Create | `src/app/pages/alerts/*` |
| Create | `src/app/pages/settings/*` |
| Delete | `src/app/pages/map/*` |
| Delete | `src/app/pages/dashboard/*` |
| Modify | `angular.json` (Leaflet CSS) |
| Modify | `package.json` (leaflet dependency) |

---

## Acceptance Criteria

- [ ] App loads without the default Angular welcome screen.
- [ ] Side navigation shows: Home, Reports, Alerts, About, Settings.
- [ ] All five routes work; unknown paths redirect to Home.
- [ ] Active nav item is visually indicated.
- [ ] Sidenav is side-fixed on desktop and overlay + hamburger on mobile.
- [ ] Home page displays a Leaflet map centred on Australia, filling the content area.
- [ ] Map is usable (pan/zoom); no console errors on navigation to/from Home.
- [ ] Placeholder content renders on Reports, Alerts, About, Settings.
- [ ] Unit tests pass for updated components.

---

## Out of Scope for Stage 1

Defer to later stages:

- Live weather API integration (OpenWeatherMap, BoM, etc.)
- User location / geolocation
- Reports charts and historical data
- Real-time alerts feed
- Settings persistence (units, default city, theme)
- Authentication
- E2E tests

---

## Suggested Stage 2 Preview

- Weather service + HTTP client
- Map markers / overlays with live temperature, radar, or warnings
- Alerts page wired to warning data
- Reports page with charts
- Settings for units and default region
