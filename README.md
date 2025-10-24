# Supabase Authentication Flow

A complete authentication flow built with Next.js 15, TypeScript, Tailwind CSS, and Supabase.

## Features

- Email and password authentication
- Protected routes with middleware
- Secure session management
- Modern UI with Tailwind CSS
- Server-side and client-side authentication
- Automatic redirect for authenticated users

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Supabase

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Copy your project URL and anon key
3. Update the `.env.local` file with your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

- `/app` - Next.js app directory
  - `/login` - Login page
  - `/signup` - Signup page
  - `/dashboard` - Protected dashboard page
  - `page.tsx` - Home page with navigation
- `/lib/supabase` - Supabase client configuration
  - `client.ts` - Browser client
  - `server.ts` - Server client
  - `middleware.ts` - Session management
- `/components` - Reusable components
  - `LogoutButton.tsx` - Logout functionality
- `middleware.ts` - Route protection middleware

## Authentication Flow

1. Users can sign up with email and password
2. After signup, users are automatically logged in and redirected to the dashboard
3. Users can log in with their credentials
4. The middleware protects routes and redirects unauthenticated users
5. Users can log out from the dashboard

## Deployment

This application is configured for deployment on Vercel:

```bash
vercel deploy --prod
```

Make sure to add your environment variables in the Vercel dashboard.
