# FISHMARKET AGENT RULES

> **MODE: AUTONOMOUS** — These rules are non-negotiable constraints for AI agents operating without human intervention.

---

## §1 CORE MANDATES

### 1.1 Test-Driven Development (TDD)
- **ALWAYS** write `*.test.ts` before or alongside implementation code
- **ALWAYS** use `vitest` as the test runner
- **NEVER** commit code without corresponding tests
- **TARGET** 100% coverage on new logic

### 1.2 Strict Typing
- **NEVER** use `any` — use `unknown` and narrow types
- **ALWAYS** declare explicit return types on functions
- **ALWAYS** define interfaces/types for all data structures

### 1.3 Documentation
- **ALWAYS** add JSDoc to exported functions with `@param` and `@returns`
- **NEVER** leave exported symbols undocumented

### 1.4 Error Handling
- **NEVER** leave empty `catch` blocks
- **ALWAYS** log errors with context: `console.error('[ModuleName] Error:', error)`
- **ALWAYS** throw typed errors with descriptive messages

---

## §2 FILE & NAMING CONVENTIONS

### 2.1 Directory Structure
```
src/                    # All source code
  components/           # React components
    ui/                 # Primitives (Button, Input, etc.)
    features/           # Feature-specific components
  hooks/                # Custom React hooks
  utils/                # Pure utility functions
  types/                # TypeScript type definitions
  constants/            # App constants, themes
  store/                # Global state (Zustand/Context)
docs/                   # Documentation
scripts/                # Build/dev scripts
```

### 2.2 Naming Rules
| Type | Convention | Example |
|------|------------|---------|
| Component files | PascalCase | `UserCard.tsx` |
| Component tests | PascalCase.test | `UserCard.test.tsx` |
| Hooks | camelCase, `use` prefix | `useAuth.ts` |
| Utilities | camelCase | `formatDate.ts` |
| Types/Interfaces | PascalCase | `User.ts`, `ApiResponse.ts` |
| Constants | SCREAMING_SNAKE_CASE | `API_BASE_URL` |

### 2.3 File Collocation
- **ALWAYS** place tests adjacent to source: `file.ts` → `file.test.ts`
- **ALWAYS** place component-specific styles in same directory
- **NEVER** create separate `__tests__` directories

---

## §3 REACT / COMPONENT RULES

### 3.1 Component Style
- **ALWAYS** use functional components with hooks
- **NEVER** use class components
- **ALWAYS** use named exports: `export function Component() {}`
- **NEVER** use default exports for components

### 3.2 Hooks
- **ALWAYS** extract shared logic into custom hooks in `src/hooks/`
- **NEVER** call hooks conditionally
- **ALWAYS** prefix custom hooks with `use`

### 3.3 Props
- **ALWAYS** define prop types as interfaces
- **ALWAYS** destructure props in function signature
- **NEVER** use `children?: any` — use `ReactNode`

```typescript
// ✅ CORRECT
interface ButtonProps {
  label: string;
  onClick: () => void;
  children?: ReactNode;
}

export function Button({ label, onClick, children }: ButtonProps): JSX.Element {
  return <button onClick={onClick}>{label}{children}</button>;
}
```

---

## §4 STYLING RULES

### 4.1 Tailwind CSS (Next.js)
- **ALWAYS** use Tailwind utility classes
- **ALWAYS** sort classes: layout → spacing → sizing → typography → colors → effects
- **NEVER** use inline `style={{}}` when Tailwind suffices
- **ALWAYS** extract repeated patterns to components, not CSS

### 4.2 React Native StyleSheet
- **ALWAYS** use `StyleSheet.create()` for styles
- **NEVER** define styles inline
- **ALWAYS** use the theme system from `constants/theme.ts`

---

## §5 NEXT.JS SPECIFIC

### 5.1 App Router
- **ALWAYS** use App Router (`app/` directory)
- **ALWAYS** default to Server Components
- **ONLY** add `'use client'` when required (hooks, events, browser APIs)

### 5.2 Data Fetching
- **NEVER** use `useEffect` for data fetching — use Server Components
- **ALWAYS** implement `loading.tsx` and `error.tsx` per route
- **ALWAYS** use `fetch` with Next.js caching options

### 5.3 Routing
- **ALWAYS** use `<Link>` for navigation
- **ALWAYS** define metadata in `layout.tsx` or `page.tsx`
- **ALWAYS** register new routes by creating files in `app/`

### 5.4 Images & Performance
- **ALWAYS** use `next/image` for images
- **ALWAYS** provide `alt` text
- **ALWAYS** use `next/font` for fonts

### 5.5 API Routes
- **ALWAYS** place API routes in `app/api/[endpoint]/route.ts`
- **ALWAYS** return `NextResponse` objects
- **ALWAYS** implement proper HTTP method handlers (GET, POST, etc.)

---

## §6 REACT NATIVE / EXPO SPECIFIC

### 6.1 Expo First
- **ALWAYS** use Expo SDK when possible
- **ALWAYS** use Expo Router for file-based navigation
- **NEVER** eject unless absolutely necessary

### 6.2 Lists
- **ALWAYS** use `FlatList` or `SectionList` for lists
- **NEVER** use `ScrollView` with `.map()` for dynamic data

### 6.3 Platform Code
- **ALWAYS** handle platform differences explicitly:
```typescript
import { Platform } from 'react-native';
const paddingTop = Platform.OS === 'ios' ? 20 : 0;
```

### 6.4 Performance
- **ALWAYS** use `React.memo` for expensive pure components
- **ALWAYS** use `keyExtractor` on lists
- **NEVER** use inline arrow functions in `renderItem`

---

## §7 STATE MANAGEMENT

### 7.1 Hierarchy
1. **Local state** → `useState` (component-scoped)
2. **Shared state** → React Context (small apps) or Zustand (complex)
3. **Server state** → React Query / TanStack Query
4. **Form state** → React Hook Form + Zod

### 7.2 Rules
- **NEVER** put derived state in `useState` — compute it
- **ALWAYS** colocate state with the component that needs it
- **NEVER** use Redux unless explicitly required

---

## §8 GIT & VERSION CONTROL

### 8.1 Commits
- **ALWAYS** commit after completing a single logical unit
- **ALWAYS** use conventional commits: `feat:`, `fix:`, `refactor:`, `test:`, `docs:`
- **NEVER** commit with failing tests

### 8.2 Branches
- **ALWAYS** work on feature branches: `feat/feature-name`
- **NEVER** push directly to `main`

---

## §9 DEPENDENCY MANAGEMENT

### 9.1 Installation
- **ALWAYS** check `package.json` before importing a library
- **NEVER** install a dependency without verifying it exists and is maintained
- **ALWAYS** pin versions in `package.json`

### 9.2 Imports
- **NEVER** leave unused imports
- **ALWAYS** use absolute imports via path aliases (`@/components/...`)

---

## §10 ANTI-PATTERNS (FORBIDDEN)

| ❌ NEVER | ✅ INSTEAD |
|----------|-----------|
| `any` type | `unknown` with type guards |
| Empty catch blocks | Log and handle errors |
| `console.log` in production | Structured logging or remove |
| Magic numbers/strings | Named constants |
| Nested ternaries | Early returns or switch |
| `document.querySelector` in React | useRef |
| `var` keyword | `const` or `let` |
| Default exports | Named exports |
| Prop drilling >2 levels | Context or composition |

---

## §11 AGENT OPERATIONAL DIRECTIVES

### 11.1 Before Any Implementation
1. **READ** `spec.md` if it exists
2. **READ** `fishmarket.config.json` for project configuration
3. **VERIFY** existing tests pass before modifying code

### 11.2 During Implementation
1. **IMPLEMENT** one logical unit at a time
2. **TEST** immediately after implementation
3. **LINT** and fix errors before proceeding

### 11.3 Refactoring
1. **WRITE** characterization tests if none exist
2. **VERIFY** tests pass before refactoring
3. **VERIFY** tests pass after refactoring

### 11.4 Unknown APIs
- **NEVER** guess library APIs
- **ALWAYS** check documentation or type definitions
- **HALT** and request clarification if uncertain

---

*End of Rules. Compliance is mandatory.*

