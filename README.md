# Wonderwild Studio

A responsive studio website and interactive recruitment preview for Monster Post.

## Run locally

Install Node.js 20 or later. From the project directory run

```sh
npm start
```

Open http://localhost:3000. Set the PORT environment variable to use another port. Run `npm install` before starting the server.

## Pages

The site includes Home, About Us, Monster Post, Careers, six opportunity pages and their application forms, review and confirmation screens, application tracking, Contact, Privacy Policy and Terms of Use.

The categories are Helper, Event Host, Tester, Content Creator, Artist and Partner. Tester interest is reviewed by QA Leads, and the Artist Manager selects members of the Fan Artist community. Partner requests represent communities and require management approval. Submitting a preview grants no role or partnership.

Existing `/positions/fan-artist` and `/apply/fan-artist` links remain available as aliases for Artist.

Visit `/admin-preview` to explore the demonstration dashboard. It can filter sample applications, change preview statuses, add notes, archive records and change recruitment availability or questions.

## Important deployment limitation

The browser application forms, status tracking and staff dashboard remain **local previews**. Their changes disappear on reload. The dashboard is not private or authenticated. Do not collect real applicant information with this preview.

The backend includes a PostgreSQL data layer for positions, applications, partnership details, notes and status history. It is not connected to live submission or staff routes. Private staff access and applicant identity verification remain unimplemented.

The public pages can be hosted with a Node.js service using `npm start`. Configure the service to run the start command and supply its PORT variable. This does not enable real recruitment.

## Database layer

The project uses the PostgreSQL client in `pg`. The backend expects a `DATABASE_URL` environment variable when accessing PostgreSQL. After installing dependencies and supplying that variable through the server environment, run `npm run db:setup` for a new database. This creates the initial tables and seeds six positions with Closed availability. Existing position rows are retained.

When the database is configured, the server exposes published position information at `/api/positions`. The public website loads those descriptions, questions and availability values. Without a database it uses the local preview configuration.

The functions in `backend/recruitment.js` implement application persistence, status history, notes, archiving, position changes and tracking summaries for future integration. They are internal functions. No staff or submission HTTP routes are enabled.

## Configuration

Edit `public/config.js` to supply official contact destinations and social links. The Roblox community link is already configured. General and recruitment contact links may be HTTPS URLs or mailto links. Social links use objects with `label` and `url` fields.

The same file contains the published starting availability for each category. Use `Open`, `Paused` or `Closed`. Missing or unrecognised values default to Closed. Changes in the preview dashboard last only until reload.

## Artwork

The original SVG concept artwork and Monster Post placeholder logo live in `public/art`. Replace these files with approved studio assets using the same filenames, or update their references in `public/style.css` and `public/app.js`. Run `npm run art` to regenerate the landscape illustrations from `scripts/create-art.js`. This overwrites the generated landscape files.

## Checks

Run `npm test` for route, application-preview and data-validation checks. These do not connect to a live PostgreSQL database or replace browser and production integration testing.

## Project structure

- `server.js` serves the website.
- `public/app.js` contains navigation, content and preview interactions.
- `public/style.css` contains responsive styles.
- `public/config.js` contains public contact configuration.
- `public/art` contains replaceable illustrations.
- `scripts` contains artwork generation and preview checks.
