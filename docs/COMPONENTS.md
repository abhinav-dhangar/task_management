# Components Guide

This application heavily leverages self-contained, interactive components. 

## Component Directory Structure

```
components/
├── layout/             # Global UI shells
│   └── Sidebar.tsx     # The main navigation, active state tracker
├── tasks/              # Domain-specific components
│   ├── CreateTaskDialog.tsx  # Centralized creation modal with project context
│   ├── KanbanBoard.tsx       # Extracted drag-and-drop context and column logic
│   ├── TaskCard.tsx          # Reusable list-item card 
│   ├── TaskDetailSheet.tsx   # Slide-over panel for editing descriptions/dates
│   └── FileAttachments.tsx   # Sub-component inside the detail sheet
├── ui/                 # Reusable, primitive components
│   ├── date-time-picker.tsx  # Highly custom Calendar + Time Slot popover, inline scrolling
│   ├── calendar.tsx          # react-day-picker implementation
│   └── ...                   # Shadcn/radix primitives (Dialog, Sheet, Popover)
```

## Drag-and-Drop Implementation (`KanbanBoard.tsx`)

The board is isolated into the `KanbanBoard` component. It uses `@dnd-kit/core` with `closestCorners` collision detection, optimized for vertical sorting across multiple columns.
Optimistic updates are passed up via `onUpdateTaskStatus`, causing the card to snap into its new column instantly while the Supabase request runs in the background.

## UI Decisions

- **Motion**: Frequent use of `framer-motion` for `AnimatePresence` (list pop-layout, modal scale-ins).
- **Date Picking**: Standard HTML inputs were replaced by `react-day-picker` combined with an inline, fixed-height scrollable time selection array (`components/ui/date-time-picker.tsx`), providing an Apple Calendar-like experience. 
