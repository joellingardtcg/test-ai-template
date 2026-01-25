# FISHMARKET ARCHITECTURE MAP

> **PURPOSE:** This document tells autonomous AI agents where everything lives and where new code should go.

---

## §1 REPOSITORY OVERVIEW

```
test-ai-template/
├── .fishmarket/           # 🤖 AGENT CONFIGURATION (you are here)
│   ├── rules.md           # Coding rules and constraints
│   └── map.md             # This architecture map
├── .cursor/rules/         # Cursor IDE rules (human-focused)
├── docs/                  # Documentation and specifications
├── scripts/               # Build and scaffold scripts
├── src/                   # Source code (pre-scaffold)
├── templates/             # Framework templates
│   ├── nextjs/            # Next.js specific files
│   └── react-native/      # React Native specific files
├── fishmarket.config.json # 🔧 AGENT CONFIG FILE (generate before scaffold)
├── package.json           # Dependencies and scripts
└── tsconfig.json          # TypeScript configuration
```

---

## §2 PRE-SCAFFOLD STATE

Before running `npm run scaffold:silent`, the repository is a **template**. Source code is minimal:

| Path | Purpose |
|------|---------|
| `src/example.ts` | Example TypeScript module |
| `src/example.test.ts` | Example test file |

---

## §3 NEXT.JS ARCHITECTURE (Post-Scaffold)

After scaffolding with `framework: "nextjs"`:

```
app/                          # ← ENTRY POINT: All routes live here
├── layout.tsx                # Root layout (wraps all pages)
├── page.tsx                  # Home page (/)
├── globals.css               # Global styles
├── (routes)/                 # Route groups (URL unaffected)
│   └── [feature]/
│       ├── page.tsx          # Feature page
│       ├── loading.tsx       # Loading state
│       ├── error.tsx         # Error boundary
│       └── components/       # Feature-local components
├── api/                      # ← API ROUTES
│   └── [endpoint]/
│       └── route.ts          # API handler
└── components/               # ← SHARED COMPONENTS
    ├── ui/                   # Primitives (Button, Input, Card)
    └── features/             # Feature components (Navbar, Footer)
```

### Key Files

| File | Purpose | When to Modify |
|------|---------|----------------|
| `app/layout.tsx` | Root HTML structure, providers | Adding global providers, fonts |
| `app/page.tsx` | Home page content | Changing landing page |
| `app/globals.css` | Tailwind imports, CSS variables | Adding theme variables |
| `next.config.ts` | Next.js configuration | Adding domains, redirects |
| `tailwind.config.ts` | Tailwind customization | Extending theme, colors |

### Routing Rules

| Action | Location |
|--------|----------|
| Add new page | Create `app/[route]/page.tsx` |
| Add API endpoint | Create `app/api/[name]/route.ts` |
| Add layout for section | Create `app/[section]/layout.tsx` |
| Add loading state | Create `loading.tsx` in route folder |
| Add error handling | Create `error.tsx` in route folder |

### Component Placement

| Component Type | Location |
|----------------|----------|
| UI primitives (Button, Input) | `app/components/ui/` |
| Feature components | `app/components/features/` |
| Page-specific components | `app/[route]/components/` |
| Layouts | `app/components/layouts/` |

---

## §4 REACT NATIVE / EXPO ARCHITECTURE (Post-Scaffold)

After scaffolding with `framework: "react-native"`:

```
app/                          # ← ENTRY POINT: Expo Router file-based routing
├── _layout.tsx               # Root layout (navigation container)
├── index.tsx                 # Home screen
├── (tabs)/                   # Tab navigator group
│   ├── _layout.tsx           # Tab configuration
│   ├── index.tsx             # First tab
│   └── profile.tsx           # Profile tab
├── (auth)/                   # Auth flow group
│   ├── _layout.tsx           # Auth stack config
│   ├── login.tsx             # Login screen
│   └── register.tsx          # Register screen
└── [id].tsx                  # Dynamic route

components/                   # ← SHARED COMPONENTS
├── ui/                       # Primitives (Button, TextInput, Card)
└── features/                 # Feature components

hooks/                        # ← CUSTOM HOOKS
├── useAuth.ts
└── useTheme.ts

utils/                        # ← UTILITY FUNCTIONS
├── api.ts
└── storage.ts

constants/                    # ← APP CONSTANTS
├── theme.ts                  # Colors, spacing, typography
└── config.ts                 # App configuration

types/                        # ← TYPE DEFINITIONS
├── navigation.ts
└── api.ts

assets/                       # ← STATIC ASSETS
├── icon.png
├── splash.png
└── fonts/
```

### Key Files

| File | Purpose | When to Modify |
|------|---------|----------------|
| `App.tsx` | App entry (before Expo Router) | Initial setup only |
| `app/_layout.tsx` | Root navigation config | Adding global providers |
| `app.json` | Expo app configuration | App name, icons, splash |
| `constants/theme.ts` | Design tokens | Colors, spacing, fonts |

### Routing Rules (Expo Router)

| Action | Location |
|--------|----------|
| Add new screen | Create `app/[screen].tsx` |
| Add tab | Create file in `app/(tabs)/` and update `_layout.tsx` |
| Add stack screen | Create file in appropriate group |
| Add dynamic route | Create `app/[paramName].tsx` |
| Nest navigation | Create `_layout.tsx` in subdirectory |

### Component Placement

| Component Type | Location |
|----------------|----------|
| UI primitives | `components/ui/` |
| Feature components | `components/features/` |
| Screen-specific | In screen file or adjacent folder |

---

## §5 SHARED PATTERNS

### State Management Location

| State Type | Location | Technology |
|------------|----------|------------|
| Component state | In component | `useState` |
| Shared UI state | `src/store/` or `store/` | Zustand |
| Server state | Hooks in `hooks/` | React Query |
| Form state | In form component | React Hook Form |

### Type Definitions

| Type | Location |
|------|----------|
| API response types | `types/api.ts` |
| Component prop types | In component file |
| Shared domain types | `types/[domain].ts` |
| Navigation types | `types/navigation.ts` |

### Utilities

| Utility | Location |
|---------|----------|
| API client | `utils/api.ts` |
| Date formatting | `utils/date.ts` |
| Validation schemas | `utils/validation.ts` |
| Storage helpers | `utils/storage.ts` |

---

## §6 CONFIGURATION FILES

| File | Purpose | Agent Notes |
|------|---------|-------------|
| `fishmarket.config.json` | Agent configuration | **READ FIRST** |
| `package.json` | Dependencies, scripts | Check before importing |
| `tsconfig.json` | TypeScript config | Path aliases defined here |
| `.eslintrc.json` | Linting rules | Auto-generated |
| `next.config.ts` | Next.js config | Framework-specific |
| `tailwind.config.ts` | Tailwind config | Framework-specific |
| `app.json` | Expo config | React Native only |

---

## §7 SCRIPTS

| Command | Purpose |
|---------|---------|
| `npm run scaffold` | Interactive scaffolding (human) |
| `npm run scaffold:silent` | Non-interactive scaffolding (agent) |
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run test` | Run tests |
| `npm run lint` | Run linter |

---

## §8 AGENT WORKFLOW

### Step 1: Read Configuration
```bash
# First, read the config file
cat fishmarket.config.json
```

### Step 2: Scaffold if Needed
```bash
# If app/ doesn't exist, run scaffold
npm run scaffold:silent
```

### Step 3: Verify Structure
```bash
# Confirm expected directories exist
ls -la app/ components/ 2>/dev/null || ls -la src/
```

### Step 4: Implement Features
Follow the routing rules and component placement guidelines above.

---

## §9 ENTRY POINTS SUMMARY

| Framework | Route Entry | Component Entry | API Entry |
|-----------|-------------|-----------------|-----------|
| Next.js | `app/page.tsx` | `app/components/` | `app/api/` |
| React Native | `app/index.tsx` | `components/` | External API |

---

*End of Architecture Map.*

