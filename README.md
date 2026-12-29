# FlywordTours

Flyworld Tours & Services is a React and Vite site for travel and arrival support in Armenia.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

To build and preview the production site locally:

```sh
npm run build
npm run preview
```

The build prerenders the landing page and generates the photo credits page in `dist/`.

## Deploy on Vercel

1. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
2. Connect GitHub, grant access to `wizzopython/FlywordTours`, and select **Import**.
3. Keep the repository root as the root directory. Vercel reads the Vite preset, `npm run build`, and the `dist` output directory from [vercel.json](./vercel.json). Use Node.js 22.x if choosing a Node.js version. The site requires no environment variables.
4. Click **Deploy**. Open the deployment URL and check the landing page, the photo credits link, and the WhatsApp handoff on mobile.
5. In **Settings → Environments → Production → Branch Tracking**, confirm `main` is the production branch. Future pushes to that branch trigger production deployments.

Edit business details in [src/data/site.js](./src/data/site.js). Image sources and licences are listed in [PHOTO_CREDITS.md](./PHOTO_CREDITS.md).
