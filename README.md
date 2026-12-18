# Interactive Civil Engineering Portfolio

An interactive 3D portfolio for showcasing civil engineering projects through architectural visualizations.

## Project status

The Sanity project is `engineering-projects` (dataset `engineering-db`) and lives in `sanity/engineering-projects/`.

The project contains the Next.js, TypeScript, Tailwind CSS, shadcn/ui, ESLint, Prettier foundations and the complete Sanity CMS (schemas, Studio navigation, client, GROQ queries, typed fetchers). The public portfolio pages and 3D viewer are added in later phases.

## Requirements

- Node.js `22.22.2` (see `.nvmrc`)
- npm
- A Sanity project to use the embedded Studio at `/studio`

## Local setup

```bash
npm install
cp frontend/.env.example frontend/.env.local
```

Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in `frontend/.env.local` to values from Sanity Manage. Add `http://localhost:3000` to the Sanity project's CORS origins and allow credentials for the embedded Studio. The Studio uses Sanity account authentication; no write token is needed in this application.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the app shell and [http://localhost:3000/studio](http://localhost:3000/studio) for Sanity Studio. Until valid Sanity project values are configured, `/studio` displays a setup message.

## Sanity CMS setup (for beginners)

The portfolio owner edits all content in **Sanity Studio**, a dashboard that lives at `/studio` on the website.

1. **Create an account.** Go to [sanity.io](https://www.sanity.io) and sign up (Google or GitHub login works).
2. **Create a project.** Open [sanity.io/manage](https://www.sanity.io/manage), click **Create new project**, name it (for example "Portfolio"), and use the dataset name `production`.
3. **Find the Project ID.** On [sanity.io/manage](https://www.sanity.io/manage) open your project; the **Project ID** (8 characters) is shown at the top of the project page.
4. **Allow the website to read content.** In the project, open **API → CORS origins → Add CORS origin**, add `http://localhost:3000` and tick **Allow credentials**. Add your live website address later too. Keep the dataset **Public** so visitors can see published content; only logged-in project members can edit.
5. **Configure the environment.** Run `cp frontend/.env.example frontend/.env.local`, then set `NEXT_PUBLIC_SANITY_PROJECT_ID` to your Project ID and `NEXT_PUBLIC_SANITY_DATASET` to `production`. `NEXT_PUBLIC_SANITY_API_VERSION` is a date; keep the value from `.env.example`.
6. **Run the website.** `npm install` then `npm run dev`.
7. **Open Studio.** Visit [http://localhost:3000/studio](http://localhost:3000/studio) and log in with your Sanity account. To let others (e.g. the engineer) in, invite them under **Members** on sanity.io/manage.

### Using the Studio

The left sidebar has: **Profile**, **Projects**, **Project Categories**, **Education**, **Experience**, **Expertise** and **Website Settings**. Profile and Website Settings are single pages that already exist: click them and fill in the form; they cannot be duplicated or deleted.

- **Create your profile:** open **Profile**, fill in the tabs (_About You_, _Contact & Social Links_, _Resume / CV_), upload your photo and PDF CV, then click **Publish**.
- **Add a project:** first create at least one entry under **Project Categories**. Then open **Projects**, click the **+** button, and fill in the title, click **Generate** next to _Project URL_, choose the category, and fill in the descriptions. Use the tabs _Photos_, _Technical Details_ and _3D Model_ for the rest.
- **Upload project photographs:** in the **Photos** tab, upload the _Main Cover Photo_ (required) and add images to _Photo Gallery_. Every photo needs a short description (for accessibility and search engines).
- **Upload a 3D model:** in the **3D Model** tab, click **Upload Your 3D Building Model** and choose a `.glb` file, add a _Model Preview Picture_, then turn on **Show the 3D Viewer on This Project**. GLB is a single self-contained file and is strongly preferred. `.gltf` also works, but its texture and resource files must be available too. Keep models small so the page loads quickly; the maximum upload size depends on your Sanity plan (see sanity.io/manage and Sanity's pricing page). _Floor selection_ and _Exploded view_ only work if the model's floors/parts are separate named parts in the file; leave them off otherwise.
- **Publish:** nothing is visible to visitors until you click the green **Publish** button at the bottom of the document. Edits to a published document need to be published again.

### Sanity CLI

`npm run sanity -- <command>` runs the Sanity CLI inside `sanity/engineering-projects/` (for example `npm run sanity -- login` or `npm run sanity -- schema validate`). It reads the project ID from `frontend/.env.local`.

## Commands

```bash
npm run dev          # Start the local development server
npm run lint         # Run ESLint
npm run typecheck    # Run TypeScript without emitting files
npm run format       # Format the project with Prettier
npm run format:check # Check formatting without changing files
npm run build        # Create a production build
npm start            # Serve a production build
```

## Environment variables

See `frontend/.env.example` for the complete template. The Sanity project ID and dataset are public identifiers. `SANITY_API_READ_TOKEN` and `SANITY_REVALIDATE_SECRET` are reserved for server-side features added later; keep them empty until configured and never expose them with a `NEXT_PUBLIC_` prefix.

## Architecture notes

- The repo is an npm workspace. The root holds only docs, `.gitignore`, `.nvmrc`, the lockfile and a `package.json` that forwards scripts. All tool configuration lives in its own folder: `frontend/` (Next.js, TypeScript, ESLint, Prettier, shadcn) and `sanity/engineering-projects/` (Studio, TypeScript, ESLint, Prettier).
- `frontend/src/app/` contains App Router routes and layouts.
- `frontend/src/components/ui/` contains shadcn/ui components; add components through the shadcn CLI instead of creating parallel replacements.
- `sanity/engineering-projects/` contains the Studio configuration (`sanity.config.ts`, `structure.ts`), CLI configuration, environment handling, schemas, and the data layer in `sanity/engineering-projects/lib/` (`client.ts`, `queries.ts`, `fetchers.ts`, `image.ts`, `types.ts`).
- `sanity/engineering-projects/schemaTypes/` is the source of truth for Studio document and object schemas.
- `sanity/engineering-projects/sanity.config.ts` mounts the Studio at `/studio`; `sanity/engineering-projects/sanity.cli.ts` configures Sanity CLI commands.
- `frontend/.env.example` documents the frontend and Studio runtime environment.
- Keep pages server-rendered by default. Use client components only for browser interactivity.

See [AGENTS.md](./AGENTS.md) for the project’s architecture and coding standards.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000, Studio at /studio
npm run lint && npm run typecheck && npm run format:check && npm run build
```

Environment variables live in `frontend/.env.local` (see `frontend/.env.example`):
`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`, `NEXT_PUBLIC_SITE_URL`.
Server-only: `SANITY_REVALIDATE_SECRET` (webhook), `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_PRIVATE_KEY` (contact form).

## Content management

- **Add a project:** Studio → Projects → create. Fill in category, cover image, descriptions and (optional) challenges/solutions/tools. Tick "Featured" to show it on the homepage.
- **Upload a 3D model:** open the project → "3D Model" tab → upload a `.glb`, tick "enabled". Floor selection and exploded view are not implemented; the viewer only offers rotate, zoom, pan, reset and fullscreen.
- **Live updates:** create a Sanity webhook (filter `_type in ["profile","siteSettings","project","projectCategory","education","experience","expertise"]`, projection `{"type": _type}`) pointing to `POST /api/revalidate` with header `x-revalidate-secret: <SANITY_REVALIDATE_SECRET>`. Without it, pages refresh hourly.
- **Contact form:** sends via the EmailJS REST API from the server. In EmailJS, create an email service and a template that uses `{{from_name}}`, `{{reply_to}}`, `{{subject}}` and `{{message}}`, then enable "Allow EmailJS API for non-browser applications" under Account > Security. Without the four EmailJS variables the form shows a clear "not available" message.
