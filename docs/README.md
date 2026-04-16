# Urvashi ke Task

A modern, highly-interactive task management and project organization app optimized for single-user productivity. Built with a "Digital Sanctuary" aesthetic.

## Features

- **Project Workspaces**: Manage distinct projects, each with their own isolated metrics and tasks.
- **Kanban Board**: Drag-and-drop kanban boards scoped to individual projects for optimal clarity.
- **Global Task Tracking**: Smart filtering by status and project.
- **Rich Task Actions**: Custom `DateTimePicker` with quick presets and 15-min intervals, Markdown descriptions, and file attachments.
- **Authentication**: Seamless email magic link authentication powered by Supabase.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS + custom glassmorphism / smooth easing
- **Database / Auth**: Supabase
- **UI Components**: Headless UI concepts via Radix, animated with Framer Motion
- **Drag and Drop**: `@dnd-kit/core`

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Duplicate `.env.example` to `.env.local` and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Head to `localhost:3000` to interact with the application.
