# Turning on sync across devices

Supernova keeps progress in the browser. Sync copies it to your own free Supabase project so every device you sign in on has the same progress. It takes about ten minutes, once.

1. Create a free account at supabase.com and make a new project (any name, any region close to you).
2. In the project, open **SQL Editor**, paste the contents of `supabase/schema.sql`, and run it. This creates the `progress` table and the rules that let each account see only its own row.
3. Open **Authentication → Sign In / Providers** and make sure **Email** is turned on.
4. Open **Authentication → Emails → Magic Link** and put the code in the email, so sign-in works with a 6-digit code instead of a link. Replace the body with:
   `Your Supernova sign-in code is {{ .Token }}. It expires in one hour.`
5. Open **Project Settings → API** and copy the **Project URL** and the **anon public** key.
6. Either paste both into Supernova under **Settings → Sync across devices** (that device only), or put them in `js/config.js` and push, so every device has them:
   `export const SUPABASE = { url: 'https://xxxx.supabase.co', key: 'eyJ...' };`
   The anon key is meant to be public; the row rules from step 2 keep each account's progress private.
7. In Settings, enter your email, type the 6-digit code from the email, and you are signed in. Do the same on your other devices.

How it works: each device merges its progress with the server's copy. Lessons passed on either device count, each review card keeps its most recent answer, and study minutes and daily logs keep the larger number. Courses, goal and settings follow the most recent change. The AI tutor key is never uploaded.
