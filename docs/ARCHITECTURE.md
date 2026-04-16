# Architecture

## Data Layer (Supabase)

The application uses a lightweight relational schema tailored to single-user context:

- **Users (`auth.users`)**: Provided by Supabase Auth.
- **Projects (`projects`)**:
  - `id` (UUID)
  - `user_id` (References `auth.users`)
  - `name`, `color`
  - `created_at`
- **Tasks (`tasks`)**:
  - `id` (UUID)
  - `user_id` (References `auth.users`)
  - `project_id` (References `projects(id)`, nullable)
  - `title`, `description`, `status`
  - `due_date`
  - `created_at`

### Row Level Security (RLS)
All tables enforce RLS so that users can only select, insert, update, or delete rows where `user_id = auth.uid()`.

## App Router Structure

```
app/
├── (auth)/             # Login, Signup, Verified magic link routes
├── about/              # Landing / personal page
├── dashboard/          # Metric overviews and soon-due tasks
├── tasks/              # Global task view grouped by project
├── projects/           # Projects hub 
│   └── [id]/           # Isolated Project view (Kanban/List view)
├── board/              # Global boards hub
├── calendar/           # Monthly calendar schedule view
└── api/                # Next.js route handlers
```

## State Management and Fetching

State is managed reactively combining Supabase queries with local component state. 
- Global fetching is done through the utility boundary in `lib/queries/` to ensure consistency.
- Optimistic updates are used extensively (especially in the Kanban Board) for immediate UI feedback.

## Authentication Flow

1. User enters their email on the signup page.
2. Supabase sends a Magic Link.
3. User clicks link and is redirected to `/api/auth/callback` which exchanges the code for a session token.
4. User is redirected to `/verified`, an interstitial page that animates success and routes to `/dashboard`.
