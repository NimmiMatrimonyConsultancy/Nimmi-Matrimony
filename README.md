# Nimmi Matrimony — website starter

A responsive Next.js website connected to the existing Supabase project. The current scope is a public landing page, language selector, email OTP / phone OTP UI, and a basic signed-in account dashboard.

## Local setup

1. Install Node.js 20 or later.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` using the project's public URL and publishable key. Never add a service-role or secret key to this project.
4. Run `npm install`, then `npm run dev`.

## Supabase authentication setup

- Email OTP: in Supabase Authentication > Email Templates, ensure the sign-in template contains the OTP token placeholder `{{ .Token }}` if using the numeric code UI. If the template sends only a magic link, use the corresponding magic-link flow instead.
- Phone OTP: enable Phone under Authentication > Sign In / Providers and configure an SMS provider. SMS delivery may incur charges; it is not assumed free.
- The signup trigger creates a pending profile row. First Super Admin bootstrap must be performed by the project owner through a controlled SQL operation after the intended admin account has signed up. Never expose the bootstrap function to browser clients.

## Important scope notes

This is an early website foundation, not a production-ready matrimonial platform. It does not yet implement profile editing, matching, messaging, moderation screens, payments, document verification, or the native Android application. Those require further development and security testing. Payment gateway remains intentionally deferred.
