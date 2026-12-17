# Xudashukur Axmedov: portfolio

Next.js, TypeScript, Tailwind CSS, Framer Motion, Three.js, Lucide. English and Uzbek, dark and light.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands: `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`.

## Before you publish

| What | Where |
| --- | --- |
| Email, GitHub, Telegram, LinkedIn, availability | `src/content/site.ts` |
| Projects | `/admin` (starting list: `src/content/projects.ts`) |
| Education, courses, certificates, work | `src/content/journey.ts` |
| Skills (Docker is hidden until `verified: true`) | `src/content/skills.ts` |
| Services | `src/content/services.ts` |
| All other text | `src/i18n/en.ts`, `src/i18n/uz.ts` |

`npm run dev` shows dashed hints where something is missing. Visitors to the published site never see them: empty links are left out.

**Projects** are managed at `/admin`, see below. The six starting entries are examples, marked "Example entry".

**Numbers in About** are counted from the content files.

## Admin panel

Open `/admin` to add, edit, reorder, hide and delete projects, and to upload screenshots. Changes appear on the site straight away.

- **Password:** set `ADMIN_PASSWORD` (at least 12 characters) in `.env.local`, and separately in Vercel. Changing it signs everyone out.
- **On your computer** projects are saved in `.data/`, which is not uploaded with the code. Add your real projects on the published site.
- **On Vercel** open the project's **Storage** tab, create a **Blob** store with **Private** access, connect it to the project and redeploy. Until then the panel opens but says it cannot save.
- After the first save, the list in `src/content/projects.ts` is no longer used.

## Contact form

The form posts to `/api/contact`, which sends the message by email, by Telegram, or both. Copy `.env.example` to `.env.local` and fill in at least one option:

- **Email:** an API key from [Resend](https://resend.com) and your inbox address.
- **Telegram:** a bot token from `@BotFather` and your chat ID. Press Start in the bot's chat first.

Until then the form tells visitors that the message was not sent. The API validates input, checks the request's origin, has a hidden spam trap and allows 5 messages per 10 minutes per address. That limit is kept in memory per server instance; for a strict one, add a Vercel Firewall rule.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import it. No build settings are needed.
3. Create the Blob store described under **Admin panel**.
4. Add the variables from `.env.example` under **Settings > Environment Variables**, then redeploy.
5. With your own domain, set `NEXT_PUBLIC_SITE_URL` to it, such as `https://example.com`.

## Structure

```
src/
  app/[lang]/     pages, layout, 404, social image
  app/api/        contact form endpoint
  components/     layout, sections, projects, three (3D model), ui
  content/        everything you edit
  i18n/           translations
  lib/            validation, delivery, shared helpers
  proxy.ts        sends / to /en or /uz
```
