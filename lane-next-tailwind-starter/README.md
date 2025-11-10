# Lane — Next.js + Tailwind Starter

## Quick start
1) Install deps
```bash
npm i
```

2) Run locally
```bash
npm run dev
```

3) Deploy on Vercel
- Create a new project from this repo
- Add `NODE_VERSION` if prompted; otherwise defaults are fine
- Set any env vars later for email, analytics, etc.

## Editing content
- Home: `app/page.tsx`
- Work index: `app/work/page.tsx`
- Case studies: `content/work.ts` (add new objects; they auto-generate routes)
- About: `app/about/page.tsx`
- Contact: `app/contact/page.tsx`

## Next steps
- Swap brand colors in `tailwind.config.ts` (brand + accent)
- Replace copy and case study bullets
- Hook contact endpoint to email (Resend/Postmark) or Slack webhook
- (Optional) Add blog with MDX when ready
