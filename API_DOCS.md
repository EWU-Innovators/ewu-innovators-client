# EWU Innovators Server — API Documentation

**Base URL:** `/api/v1`  
**Response Wrapper:** All successful responses are wrapped globally by `ResponseInterceptor` in the following format:
```json
{
  "success": true,
  "data": ...
}
```
**Authentication:** Cookie-based session managed by Better Auth (`/api/v1/auth/*`). Protected routes require a valid session cookie.

---

## 1. Authentication (`/api/v1/auth/*`)
Handled by **Better Auth**:
- `POST /api/v1/auth/sign-up/email` — Register a new user (auto-assigns `MEMBER` role and creates a default public `Profile`).
- `POST /api/v1/auth/sign-in/email` — Sign in and receive a session cookie.
- `POST /api/v1/auth/sign-out` — Sign out (requires `Origin` header for CSRF protection).
- `GET /api/v1/auth/get-session` — Retrieve current authenticated session.

---

## 2. Users Module (`/api/v1/users`)
*All endpoints require `AuthGuard`. Except `/users/me`, all endpoints also require `RolesGuard` (`SUPER_ADMIN` or `ADMIN`).*

| Method | Endpoint | Description | Request Body / Params | Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/users/me` | Get authenticated user's own data | — | User object with role & profile |
| `GET` | `/users` | Get all users with role & profile | — | Array of user objects |
| `GET` | `/users/:id` | Get a single user by ID | `id` (UUID param) | User object with role & profile |
| `PATCH` | `/users/change-role/:id` | Change a user's role | `{ "role": "ADMIN" \| "MEMBER" \| "SUPER_ADMIN" }` | Updated user object |
| `PATCH` | `/users/status/:id` | Activate or suspend a user | `{ "status": "ACTIVE" \| "SUSPENDED" }` | Updated user object |
| `DELETE` | `/users/:id` | Delete a user account | `id` (UUID param) | Deleted user object |
| `POST` | `/users/send-invitation` | Send 24h email invitation (`ADMIN`, `SUPER_ADMIN`) | `{ "email": "..." }` | Invitation sent |
| `POST` | `/users/accept-invitation` | Accept invite & create account (Public — no guard) | `{ "email": "...", "name": "...", "password": "...", "token": "..." }` | Account created & `isUsed: true` |

*Notes:* Users cannot change their own role, suspend themselves, or delete themselves. `ADMIN` cannot modify another `ADMIN` or `SUPER_ADMIN`.

---

## 3. Profiles Module (`/api/v1/profiles`)

| Method | Endpoint | Access | Description | Request Body / Params | Response |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/profiles` | `ADMIN`, `SUPER_ADMIN` | Get all member profiles | — | Array of profiles |
| `GET` | `/profiles/me` | Authenticated | Get logged-in user's profile | — | Profile object |
| `GET` | `/profiles/:username` | Public | Get public profile by username | `username` (param) | Profile object (403/404 if private) |
| `PATCH` | `/profiles/me` | Authenticated | Update own profile | `{ fullName?, username?, studentId?, designation?, bio?, socialLinks?, isPublic? }` | Updated profile object |

---

## 4. Teams & Memberships Module (`/api/v1/teams`)

| Method | Endpoint | Access | Description | Request Body / Params | Response |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/teams` | Public | Get all teams | — | Array of teams with memberships & achievements |
| `GET` | `/teams/:slug` | Public | Get team by slug | `slug` (param) | Team object |
| `GET` | `/teams/:teamId/members` | Public | Get all members of a team | `teamId` (param) | Team name & member list |
| `GET` | `/teams/:teamId/members/:userId` | Public | Get a specific team member | `teamId`, `userId` (params) | Membership details (`position`, `joinedAt`, `user`) |
| `POST` | `/teams` | `ADMIN`, `SUPER_ADMIN` | Create a new team | `{ name, description, coverImage? }` | Created team object |
| `PATCH` | `/teams/:teamId` | `TeamLeadOrAdminGuard` | Edit team details | `{ name?, description?, coverImage?, isActive? }` | Updated team object |
| `DELETE` | `/teams/:teamId` | `TeamLeadOrAdminGuard` | Delete a team | `teamId` (param) | Deleted team object |
| `POST` | `/teams/:teamId/members` | `TeamLeadOrAdminGuard` | Add a member to a team | `{ userId, position?: "LEAD" \| "MEMBER" }` | Created membership object |
| `PATCH` | `/teams/:teamId/members/:userId` | `TeamLeadOrAdminGuard` | Update member position | `{ position: "LEAD" \| "MEMBER" }` | Updated membership object |
| `DELETE` | `/teams/:teamId/members/:userId` | `TeamLeadOrAdminGuard` | Remove a member from a team | `teamId`, `userId` (params) | Deleted membership object |

---

## 5. Member Projects Module (`/api/v1/projects`)

| Method | Endpoint | Access | Description | Request Body / Params | Response |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/projects/me` | Authenticated | Get all own projects | — | Array of user's projects |
| `GET` | `/projects/featured` | Public | Get all featured projects | — | Array of featured projects |
| `GET` | `/projects/:id` | Public (Soft Auth) | Get project by ID | `id` (param) | Project object (unfeatured only visible to owner) |
| `POST` | `/projects` | `ADMIN`, `SUPER_ADMIN` | Create a personal project | `{ title, description?, coverImage?, liveUrl?, githubClientUrl?, githubServerUrl?, tags?, isFeatured? }` | Created project object |
| `PATCH` | `/projects/:id` | Authenticated (Owner) | Edit own project | Partial `CreateProjectDto` | Updated project object |
| `PATCH` | `/projects/:id/toggle-feature` | Authenticated (Owner) | Toggle `isFeatured` flag | `id` (param) | Updated project object |
| `DELETE` | `/projects/:id` | Authenticated (Owner) | Delete own project | `id` (param) | Deleted project object |

---

## 6. Posts Module (`/api/v1/posts`)

| Method | Endpoint | Access | Description | Request Body / Params | Response |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/posts` | `ADMIN`, `SUPER_ADMIN` | Create a post | `{ title, content, coverImage?, status?: "PENDING" \| "PUBLISHED" }` | Created post object |
| `GET` | `/posts` | `ADMIN`, `SUPER_ADMIN` | Get all posts (all statuses) | — | Array of all posts |
| `GET` | `/posts/published` | Public | Get all published posts | — | Array of published posts |
| `GET` | `/posts/published/:id` | Public | Get single published post | `id` (param) | Published post object |
| `GET` | `/posts/pending` | Authenticated | Get pending posts (all for admins, own for members) | — | Array of pending posts |
| `GET` | `/posts/rejected` | Authenticated | Get rejected posts (all for admins, own for members) | — | Array of rejected posts |
| `GET` | `/posts/:id` | `ADMIN`, `SUPER_ADMIN` | Get any post by ID | `id` (param) | Post object |
| `PATCH` | `/posts/:id` | Authenticated (Creator) | Edit own post | `{ title?, content?, coverImage? }` | Updated post object |
| `PATCH` | `/posts/:id/approve` | `ADMIN`, `SUPER_ADMIN` | Approve pending post | `id` (param) | Post with status `PUBLISHED` |
| `PATCH` | `/posts/:id/reject` | `ADMIN`, `SUPER_ADMIN` | Reject pending post | `{ reasonForRejection }` | Post with status `REJECTED` |
| `DELETE` | `/posts/:id` | Creator or Admin | Delete a post | `id` (param) | Deleted post object |

---

## 7. Achievements Module (`/api/v1/achievements`)
*List endpoints support optional query filtering: `?type=ACHIEVEMENT` or `?type=PROJECT`.*

| Method | Endpoint | Access | Description | Request Body / Params | Response |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/achievements` | `ADMIN`, `SUPER_ADMIN` | Create achievement/project | `{ type?, title, description?, eventName?, date?, coverImage?, participantIds?, teamId?, status? }` | Created achievement object |
| `GET` | `/achievements` | `ADMIN`, `SUPER_ADMIN` | Get all achievements | `?type=ACHIEVEMENT\|PROJECT` | Array of achievements |
| `GET` | `/achievements/published` | Public | Get published achievements | `?type=ACHIEVEMENT\|PROJECT` | Array of published items |
| `GET` | `/achievements/published/:id` | Public | Get single published item | `id` (param) | Published achievement object |
| `GET` | `/achievements/pending` | Authenticated | Get pending items (all for admins, own for members) | `?type=ACHIEVEMENT\|PROJECT` | Array of pending items |
| `GET` | `/achievements/rejected` | Authenticated | Get rejected items (all for admins, own for members) | `?type=ACHIEVEMENT\|PROJECT` | Array of rejected items |
| `GET` | `/achievements/:id` | `ADMIN`, `SUPER_ADMIN` | Get any achievement by ID | `id` (param) | Achievement object |
| `PATCH` | `/achievements/:id` | Authenticated (Creator) | Edit own achievement | Partial `CreateAchievementDto` | Updated achievement object |
| `PATCH` | `/achievements/:id/approve` | `ADMIN`, `SUPER_ADMIN` | Approve pending item | `id` (param) | Item with status `PUBLISHED` |
| `PATCH` | `/achievements/:id/reject` | `ADMIN`, `SUPER_ADMIN` | Reject pending item | `{ reasonForRejection }` | Item with status `REJECTED` |
| `DELETE` | `/achievements/:id` | Creator or Admin | Delete an achievement | `id` (param) | Deleted achievement object |

---

## 8. Upload Module (`/api/v1/upload`)
*Send requests as `multipart/form-data` with key **`file`**.*

| Method | Endpoint | Access | Cloudinary Folder | Response |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/upload/user-image` | Authenticated | `ewu-innovators/users` | Cloudinary upload response (`secure_url`, `public_id`, etc.) |
| `POST` | `/upload/post-image` | `ADMIN`, `SUPER_ADMIN` | `ewu-innovators/posts` | Cloudinary upload response |
| `POST` | `/upload/banner-image` | `ADMIN`, `SUPER_ADMIN` | `ewu-innovators/banners` | Cloudinary upload response |
| `POST` | `/upload/achievement-image` | `ADMIN`, `SUPER_ADMIN` | `ewu-innovators/achievements` | Cloudinary upload response |
| `POST` | `/upload/project-image` | `ADMIN`, `SUPER_ADMIN` | `ewu-innovators/projects` | Cloudinary upload response |
