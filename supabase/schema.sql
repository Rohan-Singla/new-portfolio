-- Portfolio CMS Schema
-- Run this in your Supabase SQL Editor

-- Hero
create table if not exists hero (
  id integer primary key default 1,
  name text not null default 'Alex Rivera',
  title text not null default 'Full Stack Developer',
  subtitle text not null default '',
  description text not null default '',
  cta_primary_text text not null default 'View My Work',
  cta_primary_link text not null default '#projects',
  cta_secondary_text text not null default 'Get In Touch',
  cta_secondary_link text not null default '#contact',
  resume_url text not null default '',
  avatar_url text not null default '',
  updated_at timestamptz default now()
);

-- About
create table if not exists about (
  id integer primary key default 1,
  bio text not null default '',
  image_url text not null default '',
  location text not null default '',
  availability text not null default 'Open to opportunities',
  years_experience integer not null default 0,
  projects_count integer not null default 0,
  clients_count integer not null default 0,
  updated_at timestamptz default now()
);

-- Projects
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  tech_stack text[] not null default '{}',
  github_url text not null default '',
  live_url text not null default '',
  image_url text not null default '',
  featured boolean not null default false,
  order_index integer not null default 0,
  created_at timestamptz default now()
);

-- Experience
create table if not exists experience (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  role text not null,
  start_date text not null,
  end_date text,
  description text not null default '',
  logo_url text not null default '',
  location text not null default '',
  order_index integer not null default 0,
  created_at timestamptz default now()
);

-- Skills
create table if not exists skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  icon text not null default '⭐',
  order_index integer not null default 0,
  created_at timestamptz default now()
);

-- Contact
create table if not exists contact (
  id integer primary key default 1,
  email text not null default '',
  phone text not null default '',
  location text not null default '',
  availability_message text not null default '',
  github_url text not null default '',
  linkedin_url text not null default '',
  twitter_url text not null default '',
  updated_at timestamptz default now()
);

-- Enable RLS (read-only public access, writes via service key)
alter table hero enable row level security;
alter table about enable row level security;
alter table projects enable row level security;
alter table experience enable row level security;
alter table skills enable row level security;
alter table contact enable row level security;

create policy "Public read" on hero for select using (true);
create policy "Public read" on about for select using (true);
create policy "Public read" on projects for select using (true);
create policy "Public read" on experience for select using (true);
create policy "Public read" on skills for select using (true);
create policy "Public read" on contact for select using (true);
