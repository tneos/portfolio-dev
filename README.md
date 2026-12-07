# Developer Portfolio

A personal portfolio site for a software developer. It showcases projects and blog posts. The frontend is built with **React Router in framework mode** and uses **server-side rendering (SSR)**. Content is managed in **Strapi**, a headless CMS.

## Tech Stack

| Layer           | Technology                                                                   |
| --------------- | ---------------------------------------------------------------------------- |
| Framework       | [React Router](https://reactrouter.com/) (framework mode, SSR enabled)       |
| UI              | [React](https://react.dev/)                                                  |
| Language        | [TypeScript](https://www.typescriptlang.org/)                                |
| Styling         | [Tailwind CSS](https://tailwindcss.com/)                                     |
| Content (CMS)   | [Strapi](https://strapi.io/) (headless CMS, REST API)                        |
| Build tool      | [Vite](https://vite.dev/)                                                    |

## Features

- 🚀 **Server-side rendering**: pages are rendered on the server for fast first loads and good SEO
- 🗂️ **Projects showcase**: a list of portfolio projects with a detail page for each
- 📝 **Blog**: posts written and managed in Strapi
- 🔄 **Route loaders**: data is fetched from Strapi on the server before a page renders
- 🔒 **Type-safe routes**: React Router generates route types for TypeScript
- 🎨 **Responsive design** built with Tailwind CSS utility classes

## Project Structure

```
portfolio-dev/
├── app/
│   ├── routes/            # Route modules (pages), one folder per page
│   │   ├── home/
│   │   │   └── index.tsx  # Home page (/)
│   │   ├── about/
│   │   │   └── index.tsx  # About page (/about)
│   │   ├── contact/
│   │   │   └── index.tsx  # Contact page (/contact)
│   │   ├── projects/
│   │   │   └── index.tsx  # Projects list (/projects)
│   │   └── blog/
│   │       └── index.tsx  # Blog list (/blog)
│   ├── app.css            # Tailwind CSS entry point
│   ├── root.tsx           # Root layout, <html> shell, error boundary
│   └── routes.ts          # Route configuration
├── public/                # Static assets (favicon, images)
├── react-router.config.ts # React Router config (ssr: true)
├── vite.config.ts         # Vite + Tailwind + React Router plugins
├── tsconfig.json
└── Dockerfile
```

## Routes

Each page lives in its own folder under `app/routes/` with an `index.tsx` route module. Every route is registered in `app/routes.ts`:

```ts
import {type RouteConfig, index, route} from "@react-router/dev/routes";

export default [
  index("routes/home/index.tsx"),
  route("about", "routes/about/index.tsx"),
  route("contact", "routes/contact/index.tsx"),
  route("projects", "routes/projects/index.tsx"),
  route("blog", "routes/blog/index.tsx"),
] satisfies RouteConfig;
```

| Route           | File                            | Purpose                    | Status      |
| --------------- | ------------------------------- | -------------------------- | ----------- |
| `/`             | `app/routes/home/index.tsx`     | Home / introduction        | ✅ Created  |
| `/about`        | `app/routes/about/index.tsx`    | About me                   | ✅ Created  |
| `/contact`      | `app/routes/contact/index.tsx`  | Contact information / form | ✅ Created  |
| `/projects`     | `app/routes/projects/index.tsx` | All projects               | ✅ Created  |
| `/blog`         | `app/routes/blog/index.tsx`     | All blog posts             | ✅ Created  |
| `/projects/:id` | —                               | Single project details     | 🕒 Planned  |
| `/blog/:slug`   | —                               | Single blog post           | 🕒 Planned  |

Page titles and descriptions are set with each route's `meta` export. A default `meta` in `app/root.tsx` is used when a route doesn't define its own.

To add a page, create `app/routes/<name>/index.tsx` with a default-exported component, then register it in `app/routes.ts` with `route("<path>", "routes/<name>/index.tsx")`.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm
- A running Strapi instance (local or hosted). See [Content Management with Strapi](#content-management-with-strapi).

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:1337/api
VITE_STRAPI_URL=http://localhost:1337
```

- `VITE_API_URL`: base URL of the Strapi REST API
- `VITE_STRAPI_URL`: base URL of the Strapi server, used to build image/media URLs

> Don't commit `.env`. Any API tokens belong there and must stay out of version control.

### Development

Start the development server with Hot Module Replacement:

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

### Type Checking

Generate route types and run the TypeScript compiler:

```bash
npm run typecheck
```

## Content Management with Strapi

All project and blog content comes from Strapi. Strapi runs as a separate backend. By default it serves its admin panel at `http://localhost:1337/admin` and its REST API at `http://localhost:1337/api`.

### Content Types

Create these collection types in the Strapi admin panel:

**Project**

| Field         | Type                |
| ------------- | ------------------- |
| `title`       | Text                |
| `description` | Rich text           |
| `image`       | Media (single)      |
| `url`         | Text                |
| `date`        | Date                |
| `category`    | Text / Enumeration  |
| `featured`    | Boolean             |

**Post**

| Field     | Type                |
| --------- | ------------------- |
| `title`   | Text                |
| `slug`    | UID (from `title`)  |
| `excerpt` | Text                |
| `body`    | Rich text (Markdown) |
| `image`   | Media (single)      |
| `date`    | Date                |

Under **Settings → Users & Permissions → Roles → Public**, allow `find` and `findOne` for both types so the site can read them.

### Fetching Content

Data is loaded on the server in route `loader` functions, so pages arrive fully rendered:

```tsx
// app/routes/projects/index.tsx
import type { Route } from "./+types/index";

export async function loader({ request }: Route.LoaderArgs) {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/projects?populate=*`
  );
  const json = await res.json();
  return { projects: json.data };
}

export default function ProjectsPage({ loaderData }: Route.ComponentProps) {
  const { projects } = loaderData;
  // render projects...
}
```

## Building for Production

Create a production build:

```bash
npm run build
```

Run the production server:

```bash
npm run start
```

The build output looks like this:

```
build/
├── client/    # Static assets
└── server/    # Server-side code
```

## Deployment

### Docker

```bash
docker build -t portfolio-dev .
docker run -p 3000:3000 portfolio-dev
```

The container runs on any platform that supports Docker, such as AWS ECS, Google Cloud Run, Fly.io, Railway or DigitalOcean App Platform.

### Node Server

Deploy `package.json`, `package-lock.json` and the `build/` folder to any Node.js host, then run `npm run start`.

Deploy the frontend and the Strapi backend separately, and set the environment variables on the frontend host so they point to the production Strapi URL.

## Scripts

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start the development server with HMR    |
| `npm run build`     | Create a production build                |
| `npm run start`     | Serve the production build               |
| `npm run typecheck` | Generate route types and run `tsc`       |
