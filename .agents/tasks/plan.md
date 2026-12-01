# Implementation Plan: Remove Vercel Login Prompt and Ensure Internal Authentication

## Problem Analysis

The user reports that when they log into the application, a Vercel login prompt appears. This is inappropriate for a production-ready application. Users should be able to create an account and log in entirely within the app using email/password credentials.

After investigating the codebase:

1. **No vercel.json exists** - This means the app likely inherits Vercel's default deployment protection when deployed via Lovable/Vercel
2. **Auth infrastructure is complete** - The app already has a full Supabase email/password auth system in `src/features/resort/auth.tsx`
3. **brokeredPreviewStorage is intentional** - The `previewAuthStorage.ts` is auto-generated and falls back to localStorage in production (not the problem)
4. **Index route is not protected** - The `/` route renders the dashboard without checking authentication, which could show broken UI to logged-out users
5. **Database triggers are in place** - `setup-database.sql` has triggers that auto-create profiles when users sign up
6. **Email confirmation may be enabled** - Supabase likely has email confirmation turned on by default, which could prevent immediate login after signup

## Root Causes

1. **Missing vercel.json** - When deployed to Vercel without explicit configuration, Lovable may enable deployment protection, requiring Vercel authentication before users can even reach the app's own auth page
2. **Index route guard missing** - Unauthenticated users hitting `/` see the dashboard instead of being redirected to `/auth`
3. **No email confirmation handling** - If Supabase requires email confirmation, users who sign up cannot log in immediately, but the app doesn't explain this

## Implementation Plan

- [ ] 1. Create vercel.json to disable Vercel deployment protection
      This ensures the application is publicly accessible without Vercel's authentication layer.
      Files: `vercel.json` (create new file at project root)
      Verify: Review the file content to confirm it sets the deployment as public and disables authentication protection

- [ ] 2. Add authentication guard to the index route
      The `/` route currently renders the Home component without checking if the user is authenticated. This should redirect unauthenticated users to `/auth`.
      Files: `src/routes/index.tsx`
      Verify: Run `npm run build` to ensure the route compiles correctly

- [ ] 3. Update auth page to handle email confirmation states
      Add clear messaging when users sign up explaining they need to confirm their email (if confirmation is enabled in Supabase). Add a "Resend confirmation email" option.
      Files: `src/features/resort/auth.tsx`
      Verify: Run `npm run build` and manually test the signup flow to confirm messages appear correctly

- [ ] 4. Add authentication status check to root layout
      Ensure the root component properly handles loading states and doesn't flash protected content to unauthenticated users.
      Files: `src/routes/__root.tsx`
      Verify: Run `npm run test` to ensure routing tests pass

- [ ] 5. Document authentication flow in README
      Update README.md to explain the authentication system and how to configure Supabase email settings.
      Files: `README.md`
      Verify: Review the documentation to ensure it accurately describes the authentication flow

- [ ] 6. Create a test to verify authentication redirects
      Add a test that confirms unauthenticated users are redirected from protected routes to the auth page.
      Files: `src/test/auth-redirect.test.tsx` (create new file)
      Verify: Run `npm run test` and confirm the new test passes

## Key Decisions

**Decision 1: Create vercel.json with public access**
- Rationale: The simplest solution is to add `vercel.json` with `{"public": true}` to disable Vercel's deployment protection entirely. This makes the app publicly accessible, relying solely on the app's own Supabase authentication.
- Alternative considered: Using Vercel's password protection with environment variables, but this adds unnecessary complexity and isn't production-appropriate.

**Decision 2: Make index route use _authenticated layout**
- Rationale: Move the index route under the `_authenticated` layout group instead of trying to add auth checks inside the route itself. This follows TanStack Router's pattern and is consistent with how other protected pages work.
- Alternative considered: Adding `beforeLoad` to the index route directly, but using the layout group is cleaner.

**Decision 3: Show clear signup confirmation messaging**
- Rationale: If Supabase email confirmation is enabled (which is Supabase's default), users need to know why they can't immediately log in after signup. We'll update the success message to be clear about this.
- Alternative considered: Disabling email confirmation in Supabase settings, but that's a configuration change outside the code and less secure.

**Decision 4: Don't modify auto-generated files**
- Rationale: `src/integrations/supabase/client.ts` and `previewAuthStorage.ts` are marked as auto-generated and should not be edited. The brokered preview storage is not the cause of the Vercel login issue.
- This is the correct approach per the codebase conventions.

## Verification Strategy

After implementation:
1. Build the application: `npm run build`
2. Run tests: `npm run test`
3. Manually test the authentication flow:
   - Visit the app without being logged in
   - Confirm you're redirected to `/auth` instead of seeing a broken dashboard
   - Sign up with a new email
   - Check for clear messaging about email confirmation
   - Confirm login works after email verification (or immediately if confirmation is disabled)
4. Deploy to Vercel and confirm no Vercel login prompt appears before reaching the app

## Notes

- The storage bucket policy in `setup-database.sql` is set to public for logos, which is appropriate
- The `owns_resort` function and RLS policies properly secure all resort data to the owner
- The trigger `create_owner_profile` automatically creates profiles on user signup
- No changes needed to database schema or RLS policies
- Email confirmation status should be verified in Supabase dashboard (Settings → Authentication → Email Auth)
