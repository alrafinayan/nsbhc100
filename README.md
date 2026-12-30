# NSH 100 — Namoshankarbati High School Centenary

Official event website for the 100th anniversary celebration of **Namoshankarbati High School** (1927–2027) — *এক শতাব্দীর গৌরব, ঐতিহ্য ও ভালোবাসার মিলনমেলা*.

[Live site](https://nsbhc100-xdze.vercel.app) · [Contribute](CONTRIBUTING.md) · [Report a bug](https://github.com/alrafinayan/nsbhc100/issues/new?template=bug_report.md)

বাংলা ও ইংরেজিতে বিদ্যালয়ের ইতিহাস, অনুষ্ঠানসূচি, নিবন্ধন ও প্রবেশপত্র যাচাইয়ের ওয়েবসাইট। বাংলায়ও সমস্যা জানাতে পারেন।

## About

This Next.js application brings together a century of the school's history for students, teachers and alumni: the story of the school from its foundation through the Language Movement and the Liberation War to the centenary festival, event information, a photo gallery, alumni pages and contact details, in Bangla and English.

## Tech stack

- **Next.js** (App Router) with **TypeScript**
- **Prisma** for data access
- **Tailwind CSS** for styling
- Deployed on **Vercel**

## Find your way around

| Area | Route | Source |
| --- | --- | --- |
| School history | /history | [History page](src/app/history/page.tsx) |
| Event programme | /schedule | [Schedule page](src/app/schedule/page.tsx) |
| Registration | /register | [Registration page](src/app/register/page.tsx) |
| Pass verification | /verify | [Verification page](src/app/verify/page.tsx) |
| Bangla and English text | Shared | [Translations](src/lib/translations.ts) |

## Getting started

Use Node.js 24 and npm. To check translations without installing dependencies or connecting to a database, run the following from the repository root.

```bash
git clone https://github.com/alrafinayan/nsbhc100.git
cd nsbhc100
node --test tests/translations.test.mjs
```

To preview the web app locally, continue in the same directory.


```bash
npm ci
npm run dev
```

Open http://localhost:3000 in your browser.

A page rendering locally does not confirm that data is saved. For data-backed testing, use a separate test environment with synthetic records. Review [database configuration](src/lib/db.ts), the [PostgreSQL schema](prisma/schema.prisma) and [Supabase configuration](src/lib/supabase.ts) before testing registration or verification. Keep local settings in `.env.local` and never commit credentials.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Generate the Prisma client and build for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Author

Built and maintained by [Al Rafi Nayan](https://github.com/alrafinayan).

## License

The project's source code is available under the [MIT License](LICENSE).
This license does not cover school logos, photographs, event content or personal data.
Third-party components retain their own licenses.
