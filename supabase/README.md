# Blog discussions

1. Open the portfolio project in the [Supabase dashboard](https://supabase.com/dashboard). Check that it is active and that its project URL matches the portfolio configuration.
2. Open SQL Editor, create a query, paste [the migration](migrations/20261230000000_blog_discussion.sql), and run it as the project owner. The migration creates two private tables and the public `blog_discussion` function. Re-running it preserves rows.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY` in both `.env.local` and the production hosting environment. If `NEXT_PUBLIC_SUPABASE_ANON_KEY` is also set, the client prefers it. Remove a stale value. Use only a publishable or anon key in these settings.
4. Restart local development or redeploy the updated app. Open `/api/discussion?post=practical-ui-rules-for-better-interfaces`. A successful response contains `likes`, `liked` and `comments`.
5. Check a blog post in two browser profiles. Like it in one profile and refresh the other. The count should update in both and the heart should fill only for the first profile.

Reader identity uses a browser cookie. Clearing it removes the ability to manage previous comments. Visitors can call the function directly with their own reader tokens. The five-second comment limit applies per reader and post. It does not prevent someone from creating additional identities.

During an outage the browser can save a pending like or unlike. Reload the post or click Retry to sync it. Comments require a working connection. The migration does not import local SQLite files.
