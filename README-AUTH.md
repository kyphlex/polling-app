# Next.js Authentication Flow with Supabase

This project implements a complete authentication flow for a Next.js application using Supabase for authentication services.

## Features

- User registration with email/password
- User login with email/password
- Form validation using Zod and React Hook Form
- Global authentication state management with Context API
- Responsive UI with minimal styling
- Error handling and loading states

## Project Structure

```
/app
  /auth
    /login
      page.tsx       # Login page
    /register
      page.tsx       # Registration page
/components
  LoginForm.tsx     # Login form component
  RegisterForm.tsx  # Registration form component
/context
  AuthContext.jsx   # Authentication context provider
/lib
  supabase.js       # Supabase client configuration
```

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## Getting Started

1. Install dependencies:
   ```
   npm install
   ```

2. Run the development server:
   ```
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Authentication Flow

1. The home page redirects to the login page
2. Users can navigate between login and registration pages
3. Form validation occurs on both client-side and server-side
4. Authentication state is managed globally through the AuthContext
5. Successful login/registration redirects to the protected content

## Technologies Used

- Next.js 13+ (App Router)
- Supabase Authentication
- React Hook Form
- Zod Validation
- Tailwind CSS