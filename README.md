# Student Enrollment Portal

A small full-stack student enrollment app built with Next.js, TypeScript, Tailwind CSS and Supabase.

## Features

- Student signup and login with Supabase Auth
- Automatic profile creation in PostgreSQL
- Authenticated student directory
- Logout
- Responsive layout

## Requirements

- Node.js 20 or newer
- npm
- A Supabase project

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and add your Supabase project URL and anon/publishable key.

3. In your Supabase project, open **SQL Editor**, paste the contents of `supabase/schema.sql`, and run it.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000.

## Supabase setup

In Supabase, find the project URL and anon/publishable key in the project's API settings. Add them to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-or-publishable-key
```

The SQL script creates the `profiles` table, row-level security policies, and a database trigger that creates a profile whenever a student signs up.

The app uses Supabase's public anon/publishable key with RLS. Do not put a service-role key in the browser or commit secrets to Git.

If email confirmation is enabled in Supabase Auth, a new student must confirm their email before logging in. For a quick classroom demo, you can adjust the email-confirmation setting in Supabase Auth settings, or keep confirmation enabled and test the email flow.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import that repository into Vercel.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` under the Vercel project's Environment Variables.
4. Deploy.

Use the same Supabase project and run the SQL script only once. Add your deployed Vercel URL to Supabase Auth's allowed redirect/site URL settings if you later configure email confirmation links.

## Notes

- The dashboard is protected by Supabase authentication.
- Only authenticated users can read the student directory.
- Profile rows are created by a database trigger, not by trusting browser-side inserts.
