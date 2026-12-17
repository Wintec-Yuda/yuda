# Mochamad Yuda Trinurais — Portfolio

Personal portfolio built with Next.js 15, TypeScript, Tailwind CSS 4, Three.js (React Three Fiber), Framer Motion and Lenis.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

- `src/data/profile.ts` — profile, stack, experience and projects
- `src/data/scene.ts` — nodes and connections of the 3D `system.map`
- `public/cv/` — downloadable CV

To add a project, push an item to `projects` in `profile.ts` with `status: "live"`, plus `url`, `repo` and `image` (put images in `public/projects/`).
