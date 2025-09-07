# Next.js Authentication with Supabase

## Overview

This project implements a complete authentication system using Next.js App Router and Supabase. The authentication flow includes:

- User registration with email/password
- User login with email/password
- Protected routes with middleware
- Global authentication state management
- Redirect logic for authenticated and unauthenticated users

## Authentication Flow

1. **User Registration**:
   - User enters email, password, and confirms password
   - Form validation ensures data integrity
   - On submission, Supabase creates a new user account
   - User receives a confirmation email (if email confirmation is enabled in Supabase)

2. **User Login**:
   - User enters email and password
   - On successful authentication, user is redirected to the dashboard
   - Failed login attempts show appropriate error messages

3. **Protected Routes**:
   - Middleware checks authentication status for protected routes
   - Unauthenticated users are redirected to the login page
   - Authenticated users accessing login/register pages are redirected to the dashboard

4. **Authentication State**:
   - Global AuthContext provides authentication state across the application
   - Components can access user data, loading state, and authentication methods

## Project Structure

```
/app
  /auth
    /login
      page.tsx       # Login page
    /register
      page.tsx       # Registration page
  /dashboard
    page.tsx         # Protected dashboard page
  /profile
    page.tsx         # Protected profile page
  layout.js          # Root layout with AuthProvider
  page.tsx           # Home page with redirect logic
/components
  LoginForm.tsx      # Login form component
  RegisterForm.tsx   # Registration form component
/context
  AuthContext.jsx    # Authentication context provider
/lib
  supabase.js        # Supabase client configuration
middleware.js        # Route protection middleware
```

## Implementation Details

### Authentication Context

The `AuthContext` provides:

- `user`: The current authenticated user or null
- `loading`: Boolean indicating if authentication state is being checked
- `error`: Any authentication errors
- `signIn`: Function to log in a user
- `signUp`: Function to register a new user
- `signOut`: Function to log out a user
- `resetPassword`: Function to initiate password reset

### Middleware

The middleware:

- Runs on all non-static routes
- Checks authentication status using Supabase
- Redirects unauthenticated users from protected routes
- Redirects authenticated users from login/register pages

### Protected Routes

Protected routes:

- Check authentication status on client-side
- Show loading state while checking
- Redirect to login if unauthenticated
- Display content only to authenticated users

## Usage

### Accessing User Data

```jsx
'use client';
import { useAuth } from '../context/AuthContext';

export default function MyComponent() {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Not authenticated</div>;
  
  return <div>Hello, {user.email}</div>;
}
```

### Authentication Actions

```jsx
'use client';
import { useAuth } from '../context/AuthContext';

export default function AuthActions() {
  const { signIn, signUp, signOut } = useAuth();
  
  const handleLogin = async () => {
    try {
      await signIn({ email: 'user@example.com', password: 'password' });
      // Success - redirect handled by middleware
    } catch (error) {
      console.error('Login failed:', error);
    }
  };
  
  return (
    <div>
      <button onClick={handleLogin}>Sign In</button>
      <button onClick={signOut}>Sign Out</button>
    </div>
  );
}
```

## Configuration

To configure Supabase authentication:

1. Create a `.env.local` file with your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

2. Configure authentication providers in your Supabase dashboard

3. Customize the protected routes in the middleware.js file