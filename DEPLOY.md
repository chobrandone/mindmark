# Deploying Mind Mark International

Recommended setup: **Supabase** (PostgreSQL database) + **Vercel** (website hosting, made by the Next.js team), deploying automatically from the GitHub repository `chobrandone/mindmark`.

> Never paste passwords or connection strings into chat, email or GitHub. Keep them in `.env.deploy` (ignored by git, and not read by Next.js so local builds keep using your local database) and in the hosting dashboard's environment-variable settings.

## 1. Create the database (Supabase)

1. Create an account at supabase.com and a **new project** named `mindmark`.
   - Region: **East US (North Virginia)** for the Americas/U.S. base, or **West EU (Paris)** to favour Europe and Cameroon.
   - Choose a strong database password and save it in your password manager.
2. When the project is ready, click **Connect** (top of the project page) → **ORMs / Prisma** or **Connection string**.
3. Copy two URLs into `.env.deploy` (in this project folder), replacing `[YOUR-PASSWORD]`:
   - **Transaction pooler** (port **6543**) → `DATABASE_URL`, and keep `?pgbouncer=true&connection_limit=1` at the end
   - **Session pooler** (port **5432**) → `DIRECT_URL`
4. Also set `ADMIN_EMAIL` to the email you will log in with. `AUTH_SECRET` and `ADMIN_PASSWORD` are already generated in that file.

## 2. Create the tables and first admin

From this folder (with `.env.deploy` filled in):

```bash
npm run db:deploy:prod     # creates all tables in the live database
npm run db:seed:prod       # admin account, FAQs, planned Diaspora Forum, booking settings (off)
```

The admin password is the `ADMIN_PASSWORD` value in `.env.deploy`. Change it after your first login (Admin → Account).

## 3. Host the website (Vercel)

1. Sign up at vercel.com **with your GitHub account**, then **Add New → Project → Import** `chobrandone/mindmark`.
2. Framework preset: **Next.js** (detected automatically). Leave build settings as they are.
3. **Environment Variables**: copy every line from `.env.deploy` into the Vercel form (Production). At minimum:
   `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`
   Optional: `SMTP_*`, `MAIL_FROM`, `TEAM_NOTIFY_EMAIL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GA_ID`.
   (`ADMIN_EMAIL` / `ADMIN_PASSWORD` are only needed for the seed step, not on Vercel.)
4. **Settings → Functions → Region**: pick the region closest to your Supabase project (e.g. Washington D.C. `iad1` for US East, Paris `cdg1` for EU Paris).
5. Click **Deploy**. Every future `git push` to `main` redeploys the site automatically.

Plan note: Vercel's free *Hobby* plan is for personal, non-commercial use. A company website should use **Vercel Pro**.

## 4. Connect your domain

Vercel → Project → **Settings → Domains** → add `your-domain.com` and follow the DNS instructions at your domain registrar. Then update `NEXT_PUBLIC_SITE_URL` in Vercel to `https://your-domain.com` and redeploy.

## 5. After going live

- Visit `https://your-domain.com` (English) and `/fr` (French); log in at `/admin`.
- Submit each form once by hand and confirm the team alert and the visitor confirmation arrive. (`npm run test:smoke` is for local or staging use: on the live site the spam limits will correctly block it.)
- Google Search Console: verify the domain and submit `https://your-domain.com/sitemap.xml`.
- Work through the remaining items in [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md).

## Good to know

- **Image uploads:** Vercel limits each request to about 4.5 MB. Upload project photos a few at a time (one large photo per save is safest). Compress photos to under 1–2 MB before uploading.
- **Spam protection** is built in. For the strongest protection, create a free Cloudflare Turnstile widget (dash.cloudflare.com → Turnstile) for your domain and add `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in Vercel.
- **Your domain's email reputation:** ask your email provider for the SPF, DKIM and DMARC DNS records. They stop others sending mail that pretends to come from your domain.
- **Backups:** Supabase's free plan does not include automatic backups; paid plans do.
- **Free Supabase projects pause** after a week of no activity. A live website keeps it active; a paid plan never pauses.
