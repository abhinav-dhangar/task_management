-- Projects (boards/workspaces)
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  name text not null,
  color text default '#0071e3',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Tasks
create table if not exists tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  project_id uuid references projects(id) on delete set null,
  title text not null,
  description text,
  status text check (status in ('todo','in_progress','done')) default 'todo',
  due_date date,
  sort_order int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- File attachments
create table if not exists task_files (
  id uuid primary key default gen_random_uuid(),
  task_id uuid references tasks(id) on delete cascade,
  user_id uuid references auth.users not null,
  file_name text not null,
  file_url text not null,
  file_size bigint,
  mime_type text,
  created_at timestamptz default now()
);

-- Enable RLS
alter table projects enable row level security;
alter table tasks enable row level security;
alter table task_files enable row level security;

-- RLS policies: users own their data
create policy "Users can manage their own projects"
  on projects for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can manage their own tasks"
  on tasks for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can manage their own files"
  on task_files for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Updated_at trigger
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger tasks_updated_at
  before update on tasks
  for each row execute function update_updated_at();

create trigger projects_updated_at
  before update on projects
  for each row execute function update_updated_at();

-- Default project seeder (called after user signs up)
-- Run this in a Supabase Function or Edge Function if needed

-- Storage bucket for task attachments
-- Run in Supabase dashboard or CLI:
-- insert into storage.buckets (id, name, public) values ('task-files', 'task-files', false);
