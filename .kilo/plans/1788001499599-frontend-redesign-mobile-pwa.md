# AIC Church Frontend Redesign & PWA Upgrade Plan

## Context
- Next.js 15 + React 19 + Tailwind v3
- Offline-first with Dexie (IndexedDB wrapper), service worker, background sync
- Current UI: warm reverent palette, Fraunces + Plus Jakarta Sans, Material Symbols, `neo-raised` surfaces
- Mobile-first PWA targeting Android/iOS install

## Goals
1. Elevate visual design above generic template feel
2. Fix navigation information architecture for mobile
3. Define church offices and role-specific flows
4. Strengthen PWA experience (offline, sync, install, haptics)

---

## Phase 1 — Design System & Visual Language
**Owner: Frontend**

### 1.1 Typography scale
- Establish a strict 6-type scale: `display-xl` through `caption`
- Use Fraunces only for hero/display; Plus Jakarta Sans for everything else
- Add a single accent display font for major CTAs or liturgical headings (e.g., Playfair Display or Cormorant) loaded via `next/font/google`
- Set `line-height`, `letter-spacing`, and `max-width` rules per tier to prevent ragged lines

### 1.2 Color & elevation
- Keep warm palette but add a `shadow-elevation` scale (`shadow-sm` through `shadow-xl`) using warm-tinted shadows instead of generic gray
- Replace hard `neo-raised` borders with subtle gradients + shadow on primary surfaces
- Introduce `surface-high` for sticky headers and `surface-low` for chips/tags
- Add dark-mode palette refinement (currently flat; add warmth via tinted shadows)

### 1.3 Iconography
- Audit all Material Symbols usage; standardize FILL/weight variants
- Replace ad-hoc inline SVGs with a `Icon` wrapper component handling size, color, and fill state

### 1.4 Motion
- Define 4 animation tokens: `ease-out`, `ease-in-out`, `spring`, `snappy`
- Page transitions: fade + 8px slide-up
- List items: staggered `translateY` with 40ms delay increments
- Bottom nav: active indicator expands with spring curve
- Loading states: shimmer with church-tinted gradient

---

## Phase 2 — Navigation & Information Architecture
**Owner: Frontend**

### 2.1 Bottom nav redesign
- Reduce to **5 tabs max**; group role-specific modules into a **hub tab** instead of flat list
- Example: `Home | Bible | Give | Connect | More` where `More` opens role-specific module grid
- Active tab: pill-shaped indicator + icon fill + label bold
- Add `middle` action button for frequent actions (e.g., Give, Scan QR)

### 2.2 Module hub (per role)
- Replace long flat bottom nav with a modular grid
- Role decides which modules appear in the hub
- Admin gets `More` tab; Member gets `More` with Bible, Events, Give, People, Settings

### 2.3 Header patterns
- Sticky `PageHeader` with back button, title, subtitle, and optional action
- Collapsible header on scroll for pages with long lists
- Search bar moves into header on scroll down, expands when focused

### 2.4 Deep links & breadcrumbs
- Add `Breadcrumb` component for nested routes (dashboards, ministry pages)
- Ensure every card/list item has `cursor-pointer` and clear affordance

---

## Phase 3 — Offices & Role Definitions
**Owner: Product + Frontend**

### 3.1 Office model
Replace raw role enum with **church office** concepts. Each office maps to 1..N app capabilities.

| Office | Display Name | App Capabilities |
|--------|-------------|------------------|
| PASTOR | Senior Pastor / Rev. | Sermon editor, member oversight, announcements, attendance overview, communications |
| ELDER | Elder | Announcements, attendance, prayer requests oversight, member directory |
| DEACON | Deacon | Treasury oversight, offerings review, benevolence tracking |
| YOUTH_MINISTRY_LEADER | Youth Leader | Youth roster, events, attendance, communications |
| WOMENS_MINISTRY_LEADER | Women's Ministry | Events, prayer breakfasts, attendance, announcements |
| SUNDAY_SCHOOL_SUPERINTENDENT | Sunday School Supt. | Classes, attendance, curriculum, parent comms |
| TREASURY_STEWARD | Treasury Steward | Offerings, giving reports, budgets, M-Pesa reconciliation |
| MEMBER | Member | Bible, sermons, prayer, giving, announcements, profile |
| ADMIN | Admin | All modules, member CRUD, settings, sync status, roles |

### 3.2 Role guard updates
- Move `ROLE_ROUTES` and `NAV_BY_ROLE` to a configurable `officeCapabilities` map
- Add route-level `meta` for breadcrumb title and required capability
- `RoleGuard` should render 404 (not redirect) for unauthorized capability access

### 3.3 Profile page as identity center
- Show office badge, join date, group affiliation
- Tabs: Overview | Activity | Settings
- Allow switching visible name / avatar (no email change)

---

## Phase 4 — Core User Flows
**Owner: Product + Frontend**

### 4.1 Onboarding & first run
1. **Landing**: Enhanced with animated illustration + social proof
2. **Sign up / Sign in**: Add phone-number auth path (OTP) alongside email
3. **Role selection**: First-time user picks or is assigned an office
4. **Permissions briefing**: "As a Youth Leader you can..." modal
5. **Offline-first intro**: Brief tooltip on sync status and data privacy

### 4.2 Member daily flow
1. Open app → Home (verse, next service, quick actions)
2. Bottom nav → Bible/Sermons/Give/Connect
3. Announcements show as card stack with swipe-to-dismiss
4. Give flow: amount → method (M-Pesa / Card / Cash) → confirmation → receipt
5. Profile: saved verses, giving history, notifications settings

### 4.3 Ministry leader flow
1. Home → Dashboard or Module Hub
2. Attendance: QR scanner or manual list
3. Communications: compose announcement → preview → send
4. Reports: date range → export PDF/CSV

### 4.4 Admin flow
1. Home → Admin Dashboard
2. Members: search, invite, assign office
3. Sync status: pending mutations, last sync time, retry failed
4. Settings: seed data, theme toggle, notification rules

---

## Phase 5 — Mobile PWA Polish
**Owner: Frontend**

### 5.1 Install experience
- Add `beforeinstallprompt` handler with custom banner (not browser default)
- Show "Add to Home Screen" CTA on landing after 2 visits
- iOS: in-app banner with instructions (iOS cannot auto-trigger)

### 5.2 Offline & sync UX
- Persistent sync status bar (top of app): "Synced", "Syncing...", "Offline — 3 pending"
- Offline banner on pages requiring network (e.g., live stream, giving)
- Empty state illustrations for offline-only data

### 5.3 Touch & interaction
- All tappable elements >= 48x48px
- Swipe actions on list items (archive, share, delete)
- Pull-to-refresh on scrollable lists
- Haptic feedback on success actions (giving confirmed, QR scanned) via `navigator.vibrate`

### 5.4 Performance
- Route-based code splitting (Next.js default)
- Font loading: `font-display: swap` + `size-adjust` fallback
- Images: use `next/image` with local placeholder + blur
- Bundle audit: target < 150KB initial JS

---

## Phase 6 — Component Upgrades
**Owner: Frontend**

### 6.1 New components
- `Icon`: unified wrapper for Material Symbols
- `EmptyState`: illustration + title + subtitle + CTA
- `ErrorBoundary`: fallback UI + retry button
- `SkeletonScreen`: per-route skeletons replacing loading spinners
- `BottomSheet` (exists): upgrade to draggable with snap points
- `CommandPalette`: search + navigate from anywhere (Cmd+K)

### 6.2 Component audit
- `TopBar`: drop hardcoded lowercase roles; accept `Role` enum
- `BottomNav`: implement hub pattern
- `NeoCard`: split into `Card`, `CardHeader`, `CardFooter` for composition
- `PageContainer`: remove max-width constraint on dashboard pages; keep max-w-xl on content pages

### 6.3 Forms
- Standardize input field: floating label or top-label with helper text
- Add `useForm` helper with validation
- Button: primary, secondary, ghost, danger variants with loading state

---

## Phase 7 — Content & Empty States
**Owner: Product + Frontend**

### 7.1 Every page needs 3 states
- Loading: skeleton matching final layout
- Empty: friendly illustration + next action
- Error: retry + fallback content

### 7.2 Microcopy
- Replace generic "Oops!" with church-appropriate "Let's try that again"
- Use inclusive language: "your church family", "our community"
- Buttons: verbs, not nouns ("Start giving", "Join live", "Send prayer")

---

## Rollout & Validation
1. Run `npm run lint` + `npm run build` after each phase
2. Test on Chrome Android + Safari iOS simulators
3. Lighthouse audit: target Performance >= 90, Accessibility >= 95, PWA >= 90
4. Manual QA: all 8 roles, all routes, offline mode, sync, install flow
5. Accessibility: color contrast (WCAG AA), focus order, screen reader labels

## Out of Scope
- Backend API changes (assume `/api/*` stays stable)
- Migration away from Dexie (stay offline-first)
- Multi-tenant or multi-church support
- Payment processing integrations (UI only)

## Next Steps
1. Pick Phase 1 or Phase 5 to start (visuals or PWA)
2. Define 3 pilot routes for redesign: Home, Sermons, Dashboard
3. Assign designer review for visual direction before coding
