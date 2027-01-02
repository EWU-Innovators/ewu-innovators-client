# EWU Innovators — Engineering & Architecture Instructions (`instructions.md`)

## 1. Core Mandate & Design Alignment
- **Project:** Official Frontend Platform for **EWU Innovators** (East West University Student Engineering & Programming Team).
- **Design System Compliance:** Strictly follow `design.md` for all UI/UX rules (Dark mode `#09090B`, Metallic Gold `#E5B84B`, strict `0px` border-radius `rounded-none`, and shared architectural patterns).
- **Tech Stack:** Next.js (App Router), TypeScript (`strict: true`), React Compiler (`reactCompiler: true`), Tailwind CSS, TanStack Query, Zod, Sonner (`sonner`), Lucide/React Icons, GSAP (`useGSAP`), Framer Motion, and Lenis.

---

## 2. Strict Folder Architecture (`src/`)
Everything MUST live inside the `src/` directory following this exact modular structure:

```text
src/
├── app/                                  # Next.js App Router (Routes, Layouts, Loading, Error)
│   ├── (public)/                         # Public website routes
│   │   ├── page.tsx                      # Assembles Home sections ONLY
│   │   ├── projects/
│   │   │   └── page.tsx                  # Assembles Projects sections ONLY
│   │   ├── achievements/
│   │   │   └── page.tsx                  # Assembles Achievements sections ONLY
│   │   ├── posts/
│   │   │   └── page.tsx                  # Assembles Posts sections ONLY
│   │   └── team/
│   │       └── page.tsx                  # Assembles Team sections ONLY
│   │
│   ├── (auth)/                           # Authentication routes (Login, Register, Forgot Password)
│   │   ├── login/
│   │   │   ├── page.tsx                  # Assembles Login sections
│   │   │   └── sections/
│   │   │       ├── LoginFormSection.tsx
│   │   │       └── components/
│   │   └── layout.tsx
│   │
│   ├── (dashboard)/                      # Protected Unified Dashboard Group
│   │   └── dashboard/
│   │       ├── layout.tsx                # Wraps with <DashboardLayout/> + DB Role Guard
│   │       ├── page.tsx                  # Unified Overview (Role-aware workspace & system metrics)
│   │       │
│   │       ├── # --- LEVEL 1: MEMBER ROUTES (Accessible by MEMBER, ADMIN & SUPER_ADMIN) ---
│   │       ├── profile/                  # Edit personal bio, portfolio URL, GitHub, LinkedIn, skills
│   │       │   ├── page.tsx
│   │       │   └── sections/
│   │       │       ├── ProfileSettingsSection.tsx
│   │       │       └── components/
│   │       │           └── ProfileUpdateForm.tsx
│   │       ├── my-projects/              # Submit and manage personal/team projects
│   │       │   ├── page.tsx
│   │       │   └── sections/
│   │       │       ├── MyProjectsListSection.tsx
│   │       │       └── components/
│   │       │           └── SubmitProjectForm.tsx
│   │       ├── my-posts/                 # Write, draft, and manage technical posts
│   │       │   ├── page.tsx
│   │       │   └── sections/
│   │       │       ├── MyPostsSection.tsx
│   │       │       └── components/
│   │       │           └── PostEditorForm.tsx
│   │       │
│   │       ├── # --- LEVEL 2: ADMIN ROUTES (Accessible by ADMIN & SUPER_ADMIN) ---
│   │       ├── manage-members/           # Approve members & assign domain tags (Web/Cyber/Robotics)
│   │       │   ├── page.tsx
│   │       │   └── sections/
│   │       │       ├── MemberDirectorySection.tsx
│   │       │       └── components/
│   │       │           ├── MemberTable.tsx
│   │       │           └── DomainTagSelector.tsx
│   │       ├── manage-team/              # Manage public team roster, display order & roles
│   │       │   ├── page.tsx
│   │       │   └── sections/
│   │       │       ├── TeamRosterSection.tsx
│   │       │       └── components/
│   │       ├── manage-projects/          # Review, approve, feature, and manage all team projects
│   │       │   ├── page.tsx
│   │       │   └── sections/
│   │       │       ├── AllProjectsSection.tsx
│   │       │       └── components/
│   │       ├── manage-achievements/      # Add/update hackathon wins & milestones
│   │       │   ├── page.tsx
│   │       │   └── sections/
│   │       │       ├── AchievementLedgerSection.tsx
│   │       │       └── components/
│   │       │           └── AchievementForm.tsx
│   │       ├── manage-posts/             # Review, moderate, and publish member technical posts
│   │       │   ├── page.tsx
│   │       │   └── sections/
│   │       │       ├── PostModerationSection.tsx
│   │       │       └── components/
│   │       │
│   │       └── # --- LEVEL 3: SUPER_ADMIN ROUTES (Accessible by SUPER_ADMIN ONLY) ---
│   │           ├── manage-admins/        # Promote/demote Admins & manage system permissions
│   │           │   ├── page.tsx
│   │           │   └── sections/
│   │           │       ├── AdminListSection.tsx
│   │           │       └── components/
│   │           │           ├── AdminTable.tsx
│   │           │           └── RoleAssignModal.tsx
│   │           └── system-settings/      # Global site configuration & Hero Slider management
│   │               ├── page.tsx
│   │               └── sections/
│   │                   ├── HeroSliderConfigSection.tsx
│   │                   └── components/
│   │                       └── SlideForm.tsx
│   │
│   ├── layout.tsx                        # Root layout (Fonts, QueryProvider, LenisProvider, Toaster)
│   └── globals.css                       # Theme tokens, Tailwind CSS, zero-radius global rules
│
├── components/                           # All reusable & feature-agnostic UI building blocks
│   ├── shared/                           # Cross-page reusable components (SectionHeader, BlueprintGrid,
│   │                                     # CornerBracketBox, HairlineMatrix, Navbar, Footer, FormError)
│   ├── dashboard/                        # Shared Dashboard UI used across all roles
│   │   ├── DashboardSidebar.tsx          # Filters DASHBOARD_NAV_ITEMS using DB-verified UserRole
│   │   ├── DashboardTopbar.tsx           # Displays live user info & role badge ([SUPER_ADMIN], [ADMIN], [MEMBER])
│   │   ├── RoleGuard.tsx                 # Verifies DB-fetched role against route allowedRoles
│   │   ├── DataTable.tsx                 # Sharp boxy (`rounded-none`) reusable table component
│   │   └── StatusBadge.tsx               # Sharp status badges ([PENDING], [APPROVED], [REJECTED])
│   ├── ui/                               # Base atomic UI primitives (Button, Input, Select, Textarea, Modal)
│   ├── providers/                        # Context & library wrappers (QueryProvider, LenisProvider)
│   └── [misc]/                           # Other domain-specific shared folders as needed (e.g., cards/, modals/)
│
├── layout/                               # Structural layout shells
│   ├── MainLayout.tsx                    # Public pages shell (Navbar + Main + Footer)
│   └── DashboardLayout.tsx               # Protected dashboard shell (Sidebar + Topbar + Content Grid)
│
├── hooks/                                # Centralized custom & data-fetching hooks
│   ├── axios/                            # Axios instances & interceptors
│   │   └── useAxios.tsx                  # Exports axiosPublic & axiosSecure (403 -> logout interceptor)
│   ├── queries/                          # Reusable TanStack Query & Mutation hooks per domain
│   │   ├── useAuth.tsx                   # Session & useCurrentUser (fetches fresh user + role by ID from DB)
│   │   ├── useUser.tsx                   # Single user fetch by ID, role assignment, member approval, profile update
│   │   ├── usePost.tsx                   # All post queries (useGetPosts, useGetPostById) & mutations
│   │   ├── useProject.tsx                # All project queries & mutations
│   │   └── useAchievement.tsx            # All achievement queries & mutations
│   └── custom/                           # Dedicated general-purpose hooks (useDebounce.ts, useSidebar.ts)
│
├── validation/                           # Dedicated Zod validation schemas & inferred types
│   ├── auth.validation.ts
│   ├── user.validation.ts
│   ├── post.validation.ts
│   ├── project.validation.ts
│   ├── achievement.validation.ts
│   └── contact.validation.ts
│
├── constants/                            # Static configuration files
│   └── dashboardNav.ts                   # Single unified nav config with `allowedRoles: UserRole[]` per route
│
├── services/                             # Clean API service functions using Axios (axiosPublic / axiosSecure)
├── utils/                                # Helper functions (cn.ts, formatDate.ts, rolePermissions.ts)
├── data/                                 # Structured seed/initial data
└── types/                                # Global TypeScript interfaces & shared types (UserRole, etc.)
```

---

## 3. Page Composition Pattern (`Page -> Sections -> Components`)
Every single page across both `(public)` and `(dashboard)` routes MUST be built using a strict bottom-up composition hierarchy:

1. **Atomic/Sub-Components (`components/` inside each section):**
   - Whenever a section contains 2 or more distinct parts (e.g., Hero Left Content + Hero Right Image Slider, or Dashboard Filter Bar + Data Table), build each part as a separate, focused component inside that section's `components/` folder.
2. **Section Wrapper (`sections/` inside each page folder):**
   - Combine those sub-components together into a complete, self-contained section component inside the page's `sections/` directory.
3. **Final Page (`page.tsx`):**
   - Import and stack the assembled sections cleanly inside `page.tsx`. Never place raw JSX blocks, forms, or complex state logic directly inside `page.tsx`.

---

## 4. Unified Dashboard & Database Role Verification Rules
1. **Hierarchical Access Control (No Duplicate Pages):**
   - Use a single `/dashboard` route namespace without duplicating pages per role:
     - **Member Routes** (`/dashboard`, `/dashboard/profile`, `/dashboard/my-projects`, `/dashboard/my-posts`) are accessible by `MEMBER`, `ADMIN`, and `SUPER_ADMIN`.
     - **Admin Routes** (`/dashboard/manage-members`, `/dashboard/manage-team`, `/dashboard/manage-projects`, `/dashboard/manage-achievements`, `/dashboard/manage-posts`) are accessible by `ADMIN` and `SUPER_ADMIN`.
     - **Superadmin Routes** (`/dashboard/manage-admins`, `/dashboard/system-settings`) are accessible exclusively by `SUPER_ADMIN`.
2. **Database-Verified Role Resolution (By User ID):**
   - Never rely solely on stale client-side tokens for role authorization.
   - Fetch the authenticated user's fresh record (including live `role`) directly from the database by user `id` via a dedicated TanStack Query hook (`useCurrentUser` / `useGetUserById`) inside `src/hooks/queries/useAuth.tsx` or `useUser.tsx`.
3. **Dynamic Sidebar & Route Guard:**
   - `src/constants/dashboardNav.ts` defines all navigation items grouped by `WORKSPACE`, `MANAGEMENT`, and `SYSTEM` with an `allowedRoles: UserRole[]` array.
   - `<DashboardSidebar />` filters navigation items dynamically using the DB-verified `user.role`.
   - `<RoleGuard />` inside `DashboardLayout` checks the current pathname against `allowedRoles` and immediately redirects unauthorized users back to `/dashboard` (while displaying a sharp `rounded-none` skeleton loader during verification).

---

## 5. Hooks & TanStack Query Architecture (`src/hooks/`)
- **Strict Separation:**
  - `src/hooks/axios/useAxios.tsx` holds the Axios instances (`axiosPublic` and `axiosSecure`). Use `axios` instead of `fetch` for all API requests. `axiosSecure` MUST attach a response interceptor that automatically logs the user out on `403` error responses.
  - `src/hooks/queries/` holds all server-state queries and mutations grouped by domain (`useAuth.tsx`, `useUser.tsx`, `usePost.tsx`, `useProject.tsx`, `useAchievement.tsx`).
  - `src/hooks/custom/` holds non-API UI/utility hooks in their own dedicated files.
- **Domain Hook Pattern (e.g., `usePost.tsx`):**
  - Export reusable query and mutation hooks from a single domain file (`usePosts`, `useSinglePost`, `useCreatePost`, `useUpdatePost`, `useDeletePost`).
  - Always invalidate relevant `queryKey`s inside `onSuccess` callbacks.
  - Trigger **Sonner** toast notifications directly inside mutation `onSuccess` and `onError` handlers.

---

## 6. Zod Validation & Error Handling Rules (`src/validation/`)
1. **Centralized Schemas:** All Zod schemas MUST reside in `src/validation/*.validation.ts` and export both the schema and its inferred TypeScript type (`export type CreatePostInput = z.infer<typeof createPostSchema>`).
2. **Field-Level Inline Error Display:**
   - Every form input field MUST validate against its corresponding Zod schema.
   - Validation error messages MUST be displayed **directly underneath each respective input field in red text** (`text-red-500 text-xs font-mono mt-1.5`).
   - Invalid inputs must highlight their border in red (`border-red-500`) while maintaining `0px` sharp corners (`rounded-none`).
3. **Global Toast Notifications via Sonner:**
   - ALL API/action success messages and global error alerts MUST be triggered via `sonner` (`toast.success(...)`, `toast.error(...)`).
   - Configure `<Toaster />` in `RootLayout` styled to match the sharp dark-and-gold theme (`rounded-none`, `#111114` background, `#222226` border, `#E5B84B` accent).

---

## 7. React Compiler, TypeScript & Animation Guardrails
1. **React Compiler Enabled:** Do NOT manually add `useMemo`, `useCallback`, or `React.memo` unless integrating with a third-party non-React library that explicitly requires reference stability. Keep all components and hooks pure (strict Rules of React).
2. **Server vs. Client Boundary:** Keep `page.tsx` and layout shells as Server Components where possible; isolate `'use client'` to interactive sections/components using hooks, forms, GSAP, or Framer Motion.
3. **GSAP & Lenis Hygiene:**
   - Initialize Lenis once in `components/providers/LenisProvider.tsx` and sync with GSAP `ScrollTrigger`.
   - Always scope GSAP animations with `useGSAP(() => { ... }, { scope: containerRef })` for automatic cleanup.
4. **Zero `any` Policy:** Never use `any` or `@ts-ignore`. Every prop, hook return, role permission, and API payload must be strictly typed.
5. **Latest Next.js Caching & Current Docs Only:** Use Next.js 16 caching APIs (`use cache`, `cacheLife`, `cacheTag`, `revalidateTag`, etc.) according to the latest Next.js documentation wherever server-side caching is needed. Always use the latest stable APIs for every library in the stack (Next.js 16, React 19, Tailwind CSS v4, TanStack Query v5, Zod v4, GSAP, Motion, Lenis, Sonner, Better Auth) — never use deprecated APIs or outdated patterns.

---

## 8. Styling Rules (Tailwind CSS Only)
- **Always Use Tailwind CSS:** Use Tailwind CSS utility classes directly in JSX for all styling, layout, typography, spacing, colors, and responsive states everywhere across the project.
- **No Custom CSS Classes:** Do NOT write new custom CSS classes in `src/app/globals.css` (such as `.mc`, `.pc`, `.sh`, etc.). Keep `globals.css` strictly for Tailwind imports, theme tokens (`@theme`), and base resets only.

## Dashboard UI, Modals & Form Conventions
- **Modals:**
  - Always close modals when clicking outside on the backdrop (`if (event.target === event.currentTarget) onClose()`).
  - Hide scrollbars inside modals (`[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`) while preserving scrolling.
- **Forms & Validation:**
  - Clear field-level Zod validation errors and red input borders immediately on `onChange` when the user starts typing or editing.
  - Tag/chip inputs (`SkillsTagInput`) must accept an `error` prop and render a red border (`border-red-500`) on validation errors.
  - Image fields should support file upload with live preview, change/remove actions, and `unoptimized` on `next/image` for external URLs.
- **Dashboard UX:**
  - Toast notifications (`<Toaster />`) are positioned at `top-right`.
  - `FloatingContactMenu` is hidden on `/dashboard` routes.
  - Loading skeletons should match the exact dimensions and layout of the actual cards or sidebar items.
  - Use optimistic updates (`onMutate` + `onError` rollback) for instant UI feedback on toggle actions (e.g. featuring a project).
  - Always use optimistic updates (`onMutate` + `onError` rollback) for instant UI updates on role changes, status toggles (e.g. suspend/activate), deletes, and similar mutations without waiting for the server response.
  - Never use a plain URL text input for image fields — always provide a file upload input (`<input type="file" accept="image/*" />`) with local preview and deferred Cloudinary upload on submit.

- Always use a file input (`<input type="file" />`) with the appropriate `/upload/*` endpoint for image uploads instead of URL text inputs.
- Always add `data-lenis-prevent` to modals/drawers and hide their visible scrollbar (`[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`).
- Always close modals when clicking outside on the backdrop (`onClick={onClose}` on the backdrop and `onClick={(e) => e.stopPropagation()}` on the modal content).
- Whenever a card's layout, height, or structure is changed, immediately update its loading skeleton in the same turn to match.

- Keep page-level `<SectionTitle>` inside `page.tsx`, and keep only the cards/content inside `sections/*.tsx`.
