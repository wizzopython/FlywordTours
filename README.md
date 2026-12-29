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
3. Keep the repository root as the root directory. Vercel reads the Vite preset, `npm run build`, and the `dist` output directory from [vercel.json](./vercel.json). Use Node.js 22.x if choosing a Node.js version. Add the environment variables and storage described in [Enquiries and the admin page](#enquiries-and-the-admin-page).
4. Click **Deploy**. Open the deployment URL and check the landing page, the photo credits link, and the enquiry form on mobile.
5. In **Settings → Environments → Production → Branch Tracking**, confirm `main` is the production branch. Future pushes to that branch trigger production deployments.

## Enquiries and the admin page

The enquiry form posts to `api/enquiries.js`, which saves each enquiry as its own JSON file. Staff can view, search, filter, reply to, update, delete and export enquiries at `/admin`.

### Set up on Vercel

1. In the Vercel project, open **Storage → Create → Blob** and set access to **Private**. Enquiries hold personal details, so do not use a public store.
2. Connect the store to this project. Vercel adds the storage credentials for you.
3. In **Settings → Environment Variables**, add `ADMIN_PASSWORD` with a long, unique password of at least 12 characters.
4. Redeploy, send a test enquiry, and check that it appears at `/admin`.

Until the store is connected, the form tells visitors that online enquiries are unavailable. Changing `ADMIN_PASSWORD` signs everyone out. The admin page loads the newest 500 enquiries.

### Run locally

`npm run dev` and `npm run preview` also run the API. Enquiries are saved in `data/enquiries/`, which Git ignores. Copy `.env.example` to `.env.local` and set `ADMIN_PASSWORD` to use `http://localhost:5173/admin`.

## Edit the site

Change the WhatsApp numbers in `whatsappContacts` in `src/data/site.js`. The WhatsApp buttons use the first entry.

Edit business details in [src/data/site.js](./src/data/site.js). Image sources and licences are listed in [PHOTO_CREDITS.md](./PHOTO_CREDITS.md).
