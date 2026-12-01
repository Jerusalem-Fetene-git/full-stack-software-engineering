# Core System Design Document

## 1. User Stories

1. **Create Account:** As a visitor, I want to register an account with my name and email so that I can join communities.
2. **Browse & Search Communities:** As a user, I want to view all communities and search them by name so that I can find groups that match my interests.
3. **View Community Details:** As a user, I want to view a specific community's details by its ID so that I can learn what it is about before joining.
4. **Create a Community:** As an authenticated user, I want to create a new community with a name, description, and type so that I can gather people around a topic.
5. **Join / Leave a Community:** As a user, I want to join or leave a community so that I can participate in discussions.
6. **Create Posts:** As a community member, I want to publish posts inside a community so that I can share ideas and ask questions.
7. **Comment on Posts:** As a community member, I want to comment on existing posts so that I can engage in conversations with other members.
8. **Manage Community Members:** As a community admin, I want to manage member roles or remove disruptive members/posts so that the community stays safe and welcoming.

---

## 2. Roles (Both Levels)

Permissions operate at two levels: **Platform Level** and **Community Level**.

### Level 1: Platform-Wide Roles
| Role | Permissions |
| :--- | :--- |
| **User** | Can browse communities, create new communities, join communities, and manage their own profile. |
| **Super Admin** | Full platform access; can moderate any community, manage platform-wide settings, and suspend accounts. |

### Level 2: Community-Level Roles
| Role | Permissions |
| :--- | :--- |
| **Member** | Can view community content, create posts, comment on posts, and leave the community. |
| **Admin** | All Member permissions, plus editing community details, managing member roles (promote/demote), and deleting any post or comment inside that community. |

---

## 3. Entities (All Five)

### 1. User
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Display name of the user |
| `email` | `string` | Unique email address |
| `passwordHash` | `string` | Hashed password |
| `platformRole` | `'user' \| 'super_admin'` | Platform-level role |
| `createdAt` | `Date` | Account creation timestamp |

### 2. Community
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Unique identifier |
| `name` | `string` | Name of the community |
| `description` | `string` | Short summary of the community's purpose |
| `type` | `string` | Category or visibility type (e.g., `"public"`, `"private"`, `"study-group"`) |
| `createdAt` | `Date` | Community creation timestamp |

### 3. Membership
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Unique identifier |
| `userId` | `string` | Reference to `User.id` |
| `communityId` | `string` | Reference to `Community.id` |
| `role` | `'member' \| 'admin'` | Community-level role |
| `joinedAt` | `Date` | Timestamp when the user joined |

### 4. Post
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Unique identifier |
| `communityId` | `string` | Reference to `Community.id` |
| `authorId` | `string` | Reference to `User.id` |
| `title` | `string` | Post headline |
| `content` | `string` | Post body text |
| `createdAt` | `Date` | Creation timestamp |

### 5. Comment
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Unique identifier |
| `postId` | `string` | Reference to `Post.id` |
| `authorId` | `string` | Reference to `User.id` |
| `content` | `string` | Comment body text |
| `createdAt` | `Date` | Creation timestamp |

---

## 4. API Endpoint Table

| Method | Endpoint | Query / Body | Description | Status |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/communities` | `?search=<text>` (optional) | List all communities (or filter by name) | Week 1 |
| `GET` | `/api/communities/:id` | — | Get a single community by ID (`404` if not found) | Week 1 |
| `POST` | `/api/communities` | `{ name, description, type }` | Create a new community | Week 1 |
| `PATCH` | `/api/communities/:id` | `{ name?, description?, type? }` | Update community details (Admin) | Planned |
| `DELETE` | `/api/communities/:id` | — | Delete a community (Admin) | Planned |
| `POST` | `/api/communities/:id/join` | — | Join a community as a `member` | Planned |
| `GET` | `/api/communities/:id/posts` | — | List all posts in a community | Planned |
| `POST` | `/api/communities/:id/posts` | `{ title, content }` | Create a post in a community | Planned |
| `POST` | `/api/posts/:id/comments` | `{ content }` | Add a comment to a post | Planned |