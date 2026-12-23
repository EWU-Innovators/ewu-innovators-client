# EWU Innovators Server — Complete API & Service Fields Docs

**Base URL:** `/api/v1` (e.g., `http://localhost:5000/api/v1`)  
**Authentication:** BetterAuth session cookies (`credentials: 'include'` required on all requests).  
**Global Response Format:** All responses are wrapped by `ResponseInterceptor`.

---

## 1. Health Check
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | Returns server health/hello message |

---

## 2. Authentication (BetterAuth)
Handled by BetterAuth at `/api/auth/*` (`POST /api/auth/sign-in/email`, `POST /api/auth/sign-out`, `GET /api/auth/get-session`).  
> **Note:** Public sign-up is disabled. New members are invited via `POST /users/send-invitation` and onboard via `POST /users/accept-invitation`.

---

## 3. Users (`/users`)
| Method | Endpoint | Auth / Role | Request / Response Fields |
| :--- | :--- | :--- | :--- |
| `GET` | `/users` | `ADMIN`, `SUPER_ADMIN` | Returns array of users (`id`, `name`, `email`, `image`, `status`, `roleId`, `role { id, name }`, `createdAt`, `updatedAt`) |
| `GET` | `/users/me` | Authenticated | Returns current user + `role` |
| `GET` | `/users/:id` | `ADMIN`, `SUPER_ADMIN` | Returns single user + `role` |
| `PATCH` | `/users/change-role/:id` | `ADMIN`, `SUPER_ADMIN` | Body: `{ "role": "ADMIN" \| "SUPER_ADMIN" \| "MEMBER" }` |
| `PATCH` | `/users/status/:id` | `ADMIN`, `SUPER_ADMIN` | Body: `{ "status": "ACTIVE" \| "SUSPENDED" }` |
| `DELETE` | `/users/:id` | `ADMIN`, `SUPER_ADMIN` | Deletes user by ID |
| `GET` | `/users/invitations` | `ADMIN`, `SUPER_ADMIN` | Returns sent invitations (`id`, `email`, `designation`, `isUsed`, `createdAt`, `expiresAt`) |
| `DELETE` | `/users/invitations/:email` | `ADMIN`, `SUPER_ADMIN` | Deletes invitation by email |
| `POST` | `/users/send-invitation` | `ADMIN`, `SUPER_ADMIN` | Body: `{ "email": "user@example.com", "designation": "Member" }` |
| `POST` | `/users/accept-invitation` | Public | Body: `{ "name", "email", "password", "token" }` |

---

## 4. Profiles (`/profiles`)
| Method | Endpoint | Auth / Role | Request / Response Fields |
| :--- | :--- | :--- | :--- |
| `GET` | `/profiles` | `ADMIN`, `SUPER_ADMIN` | Returns all profiles (`id`, `coverImage`, `fullName`, `username`, `studentId`, `designation`, `bio`, `skills`, `socialLinks`, `userId`, `createdAt`, `updatedAt`) + `user { email, image }` |
| `GET` | `/profiles/me` | Authenticated | Returns own profile + `user { email, image, memberProjects, posts }` |
| `GET` | `/profiles/:username` | Public | Returns public profile by `username` + `user { email, image, memberProjects, posts }` |
| `PATCH` | `/profiles/me` | Authenticated | Body (all optional): `{ "fullName", "username", "coverImage", "image", "studentId", "designation", "bio", "skills": string[], "socialLinks": object }` |

---

## 5. Team Showcase (`/team-showcase`)
| Method | Endpoint | Auth / Role | Request / Response Fields |
| :--- | :--- | :--- | :--- |
| `GET` | `/team-showcase` | Public | Returns showcase members ordered by `displayOrder` (`id`, `image`, `displayOrder`, `profileId`, `profile { fullName, username, designation, socialLinks }`) |
| `GET` | `/team-showcase/:id` | Public | Returns single showcase member + `profile` |
| `POST` | `/team-showcase` | `ADMIN`, `SUPER_ADMIN` | Body: `{ "image": "url", "displayOrder": number, "profileId": "uuid" }` |
| `PATCH` | `/team-showcase/:id` | `ADMIN`, `SUPER_ADMIN` | Body (partial): `{ "image"?, "displayOrder"?, "designation"? }` (updates linked profile `designation`) |
| `DELETE` | `/team-showcase/:id` | `ADMIN`, `SUPER_ADMIN` | Deletes showcase member by ID |

---

## 6. Teams (`/teams`)
| Method | Endpoint | Auth / Role | Request / Response Fields |
| :--- | :--- | :--- | :--- |
| `GET` | `/teams` | Public | Returns all teams (`id`, `name`, `slug`, `description`, `coverImage`, `isActive`, `createdAt`, `updatedAt`) |
| `GET` | `/teams/me` | Authenticated | Returns teams the current user belongs to (`id`, `name`, `memberships { id, userId, position, joinedAt, user { name, email, image, profile { username }, role { id, name } } }`) |
| `GET` | `/teams/:slug` | Public | Returns team by `slug` |
| `GET` | `/teams/:teamId/members` | Public | Returns team members (`id`, `position`, `userId`, `teamId`, `user { id, name, image, email, profile { username } }`) |
| `GET` | `/teams/:teamId/members/:userId` | Public | Returns single team member + `user { ..., profile { username } }` |
| `POST` | `/teams` | `ADMIN`, `SUPER_ADMIN` | Body: `{ "name", "description", "coverImage"? }` |
| `PATCH` | `/teams/:teamId` | Team Lead or Admin | Body (partial): `{ "name"?, "description"?, "coverImage"?, "isActive"? }` |
| `DELETE` | `/teams/:teamId` | Team Lead or Admin | Deletes team by ID |
| `POST` | `/teams/:teamId/members` | Team Lead or Admin | Body: `{ "userId": "uuid", "position"?: "LEAD" \| "MEMBER" }` |
| `PATCH` | `/teams/:teamId/members/:userId` | Team Lead or Admin | Body: `{ "position": "LEAD" \| "MEMBER" }` *(Non-admin `LEAD` cannot change their own position)* |
| `DELETE` | `/teams/:teamId/members/:userId` | Team Lead or Admin | Removes member from team |

---

## 7. Member Projects (`/member-projects`)
| Method | Endpoint | Auth / Role | Request / Response Fields |
| :--- | :--- | :--- | :--- |
| `GET` | `/member-projects/me` | Authenticated | Returns own projects (`id`, `title`, `description`, `coverImage`, `liveUrl`, `githubClientUrl`, `githubServerUrl`, `tags`, `isFeatured`, `userId`, `createdAt`, `updatedAt`) |
| `GET` | `/member-projects/featured` | Public | Returns all featured projects |
| `GET` | `/member-projects/featured/:userId` | Public | Returns featured projects for a specific user |
| `GET` | `/member-projects/:id` | Public (optional auth) | Returns single project by ID |
| `POST` | `/member-projects` | Authenticated | Body: `{ "title", "description"?, "coverImage"?, "liveUrl"?, "githubClientUrl"?, "githubServerUrl"?, "tags"?: string[], "isFeatured"?: boolean }` |
| `PATCH` | `/member-projects/:id` | Authenticated (Owner) | Body (partial, no `isFeatured`): `{ "title"?, "description"?, "coverImage"?, "liveUrl"?, "githubClientUrl"?, "githubServerUrl"?, "tags"? }` |
| `PATCH` | `/member-projects/:id/toggle-feature` | Authenticated (Owner) | Toggles `isFeatured` boolean |
| `DELETE` | `/member-projects/:id` | Authenticated (Owner) | Deletes project by ID |

---

## 8. Posts (`/posts`)
All `GET` endpoints include `author { id, name, image, email, profile { username, designation }, role { id, name } }`.

| Method | Endpoint | Auth / Role | Request / Response Fields |
| :--- | :--- | :--- | :--- |
| `POST` | `/posts` | `ADMIN`, `SUPER_ADMIN` | Body: `{ "title", "content", "coverImage"?, "status"?: "PENDING" \| "PUBLISHED" }` |
| `GET` | `/posts` | `ADMIN`, `SUPER_ADMIN` | Returns all posts (`id`, `title`, `slug`, `content`, `coverImage`, `status`, `reasonForRejection`, `authorId`, `createdAt`, `updatedAt`) |
| `GET` | `/posts/published` | Public | Returns all published posts |
| `GET` | `/posts/published/:id` | Public | Returns published post by ID |
| `GET` | `/posts/slug/:slug` | Public | Returns published post by `slug` |
| `GET` | `/posts/pending` | Authenticated | Returns user's pending posts |
| `GET` | `/posts/rejected` | Authenticated | Returns user's rejected posts |
| `GET` | `/posts/:id` | `ADMIN`, `SUPER_ADMIN` | Returns any post by ID |
| `PATCH` | `/posts/:id/approve` | `ADMIN`, `SUPER_ADMIN` | Approves post (`status = PUBLISHED`) |
| `PATCH` | `/posts/:id/reject` | `ADMIN`, `SUPER_ADMIN` | Body: `{ "reasonForRejection": "string (max 200)" }` |
| `PATCH` | `/posts/:id` | Authenticated (Author) | Body (partial, no `status`): `{ "title"?, "content"?, "coverImage"? }` |
| `DELETE` | `/posts/:id` | Authenticated (Author) | Deletes post by ID |

---

## 9. Achievements (`/achievements`)
| Method | Endpoint | Auth / Role | Request / Response Fields |
| :--- | :--- | :--- | :--- |
| `POST` | `/achievements` | `ADMIN`, `SUPER_ADMIN` | Body: `{ "title", "description"?, "eventName"?, "date"?, "coverImage"?, "participantIds": uuid[], "teamId"?, "status"?: "PENDING" \| "PUBLISHED" \| "REJECTED" }` |
| `GET` | `/achievements` | `ADMIN`, `SUPER_ADMIN` | Returns all achievements (`id`, `title`, `slug`, `description`, `eventName`, `date`, `coverImage`, `status`, `reasonForRejection`, `participantIds`, `teamId`, `createdById`, `createdAt`, `updatedAt`) |
| `GET` | `/achievements/published` | Public | Returns all published achievements |
| `GET` | `/achievements/published/:id` | Public | Returns published achievement by ID |
| `GET` | `/achievements/pending` | Authenticated | Returns user's pending achievements |
| `GET` | `/achievements/rejected` | Authenticated | Returns user's rejected achievements |
| `GET` | `/achievements/:id` | `ADMIN`, `SUPER_ADMIN` | Returns any achievement by ID |
| `PATCH` | `/achievements/:id/approve` | `ADMIN`, `SUPER_ADMIN` | Approves achievement |
| `PATCH` | `/achievements/:id/reject` | `ADMIN`, `SUPER_ADMIN` | Body: `{ "reasonForRejection": "string (max 200)" }` |
| `PATCH` | `/achievements/:id` | Authenticated (Creator) | Body (partial, no `status`): `{ "title"?, "description"?, "eventName"?, "date"?, "coverImage"?, "participantIds"?, "teamId"? }` |
| `DELETE` | `/achievements/:id` | Authenticated (Creator) | Deletes achievement by ID |

---

## 10. Team Projects (`/team-projects`)
| Method | Endpoint | Auth / Role | Request / Response Fields |
| :--- | :--- | :--- | :--- |
| `POST` | `/team-projects` | `ADMIN`, `SUPER_ADMIN` | Body: `{ "title", "description"?, "coverImage"?, "liveUrl"?, "githubClientUrl"?, "githubServerUrl"?, "tags"?: string[], "participantIds": uuid[], "teamId"?, "status"?: "PENDING" \| "PUBLISHED" \| "REJECTED" }` |
| `GET` | `/team-projects` | `ADMIN`, `SUPER_ADMIN` | Returns all team projects (`id`, `title`, `slug`, `description`, `coverImage`, `liveUrl`, `githubClientUrl`, `githubServerUrl`, `tags`, `participantIds`, `status`, `reasonForRejection`, `teamId`, `createdById`, `createdAt`, `updatedAt`) |
| `GET` | `/team-projects/published` | Public | Returns all published team projects |
| `GET` | `/team-projects/published/:id` | Public | Returns published team project by ID |
| `GET` | `/team-projects/pending` | Authenticated | Returns user's pending team projects |
| `GET` | `/team-projects/rejected` | Authenticated | Returns user's rejected team projects |
| `GET` | `/team-projects/:id` | `ADMIN`, `SUPER_ADMIN` | Returns any team project by ID |
| `PATCH` | `/team-projects/:id/approve` | `ADMIN`, `SUPER_ADMIN` | Approves team project |
| `PATCH` | `/team-projects/:id/reject` | `ADMIN`, `SUPER_ADMIN` | Body: `{ "reasonForRejection": "string (max 200)" }` |
| `PATCH` | `/team-projects/:id` | Authenticated (Creator) | Body (partial, no `status`): `{ "title"?, "description"?, "coverImage"?, "liveUrl"?, "githubClientUrl"?, "githubServerUrl"?, "tags"?, "participantIds"?, "teamId"? }` |
| `DELETE` | `/team-projects/:id` | Authenticated (Creator) | Deletes team project by ID |

---

## 11. File Uploads (`/upload`)
All upload endpoints expect `multipart/form-data` with field name **`file`**.

| Method | Endpoint | Auth / Role | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/upload/user-image` | Authenticated | Upload user avatar/profile image |
| `POST` | `/upload/cover-image` | Authenticated | Upload profile cover image |
| `POST` | `/upload/post-image` | `ADMIN`, `SUPER_ADMIN` | Upload post cover image |
| `POST` | `/upload/banner-image` | `ADMIN`, `SUPER_ADMIN` | Upload banner/cover image |
| `POST` | `/upload/achievement-image` | `ADMIN`, `SUPER_ADMIN` | Upload achievement image |
| `POST` | `/upload/project-image` | `ADMIN`, `SUPER_ADMIN` | Upload project image |
| `POST` | `/upload/member-project-image` | Authenticated | Upload member project image |
| `POST` | `/upload/member-project-image` | Authenticated | Upload member project cover image |
| `POST` | `/upload/team-showcase-image` | `SUPER_ADMIN` | Upload team showcase member image |
| `POST` | `/upload/team-cover-image` | `ADMIN`, `SUPER_ADMIN` | Upload team cover image |
