# EWU Innovators — Client

The official web platform for **EWU Innovators** (East West University), built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **TanStack Query**, **Zod**, **Three.js / React Three Fiber**, **GSAP**, and **Better Auth**.

**Live Site:** [https://ewuinnovators.com](https://ewuinnovators.com)

---

## Key Features

### Public Platform
- **Home Showcase:** Animated intro, interactive 3D hero & stack visuals, featured team projects, achievements, and community blog posts.
- **Our Team & Member Profiles:** Team showcase with role-based filtering and individual member profile pages (`/members/[username]`) displaying bio, skills, featured projects, and published posts.
- **Projects & Achievements:** Public galleries with slug-based detail pages (`/projects/[slug]`, `/achievements/[slug]`), loading skeletons, and full Markdown rendering.
- **Blogs:** Community write-ups with Markdown support and clean plain-text card previews.

### Role-Based Dashboard (`/dashboard`)
- **Authentication & Onboarding:** Invitation-based sign-up flow, login, and role-based access control (`Super Admin` ,`Admin`, `Team Lead`, `Member`).
- **Member Workspace:** Manage personal profile (avatar/cover crop & upload), personal projects, posts, and achievements.
- **Team Lead & Admin Controls:** Manage teams, team members, team projects, member invitations, and approval workflows for pending posts, projects, and achievements.
- **Rich Markdown Editing:** Integrated `@uiw/react-md-editor` for creating and editing posts, achievements, team projects, and member projects.

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Framework** | Next.js 16.4.6 (App Router), React 19.3.0, TypeScript 5 |
| **Styling & UI** | Tailwind CSS v4, `@base-ui/react`, `lucide-react`, `sonner` |
| **Animations & 3D** | GSAP (`@gsap/react`), Framer Motion (`framer-motion` / `motion`), Three.js (`@react-three/fiber`) |
| **Data & Auth** | TanStack React Query v5, Axios, Better Auth, Zod |
| **Markdown** | `@uiw/react-md-editor`, `react-markdown`, `remark-gfm` |

---

## Architecture & Diagrams

### System Design
![System Design](./docs/system-design.svg)

### Entity Relationship Diagram (ERD)
![Entity Relationship Diagram](./docs/erd.svg)

### Role-Based Access Control (RBAC)
![RBAC Diagram](./docs/rbac.svg)

### Sign-Up & Invitation Flow
![Sign-Up Flow](./docs/sign-up-flow.svg)

---

## Project Structure

```text
src/
├── app/
│   ├── (public)/          # Public pages (Home, Our Team, Projects, Achievements, Blogs, Member Profiles)
│   ├── dashboard/         # Role-based dashboard (Profile, Teams, Projects, Posts, Achievements, Invites)
│   ├── login/             # Sign-in page
│   ├── signup/            # Invitation-based sign-up page
│   ├── globals.css        # Global styles & Tailwind v4 configuration
│   └── layout.tsx         # Root layout & providers
├── components/            # Shared UI, layout (Navbar/Footer), and Markdown components
├── hooks/                 # TanStack Query hooks & custom utilities
├── lib/                   # API client, auth client, and helpers
├── types/                 # TypeScript interfaces & types
└── utils/                 # Utility functions (e.g., stripMarkdown)
docs/
├── API_DOCS.md            # API documentation
├── system-design.svg      # System architecture diagram
├── erd.svg                # Database ERD
├── rbac.svg               # RBAC permissions diagram
└── sign-up-flow.svg       # Sign-up & invitation flow diagram
```

---

## Getting Started

### Prerequisites
- **Node.js** 20+
- **npm** (or pnpm / yarn)

### Installation

```bash
git clone <repository-url>
cd ewu-innovators-client
npm install
```

### Environment Variables
Create a `.env.local` file in the root directory and configure your backend API URL and auth environment variables as required by the server.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Production

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

---

## Documentation
- See [docs/API_DOCS.md](./docs/API_DOCS.md) for backend API endpoint details.

---

## License
This project is proprietary to **EWU Innovators**. All rights reserved.
