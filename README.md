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
3. Keep the repository root as the root directory. Vercel reads the Vite preset, `npm run build`, and the `dist` output directory from [vercel.json](./vercel.json). Use Node.js 22.x if choosing a Node.js version. Add the environment variables described in [Save enquiries to Google Sheets](#save-enquiries-to-google-sheets).
4. Click **Deploy**. Open the deployment URL and check the landing page, the photo credits link, and the enquiry form on mobile.
5. In **Settings → Environments → Production → Branch Tracking**, confirm `main` is the production branch. Future pushes to that branch trigger production deployments.

## Save enquiries to Google Sheets

The enquiry form posts to `api/enquiries.js`, a Vercel function that adds one row per enquiry. Until the variables below are set, the form tells visitors that online enquiries are unavailable.

1. Create a Google Sheet with a tab named `Enquiries`. Put these headings in row 1: `Submitted at (UTC)`, `Name`, `Phone`, `Service`, `Travel date`, `Message`.
2. In [Google Cloud Console](https://console.cloud.google.com/), create a project and enable the **Google Sheets API**.
3. Create a service account, then create a JSON key for it. Keep the file private and never commit it.
4. Share the sheet with the service account's email address as **Editor**. Keep general access restricted, because the sheet holds personal details.
5. In Vercel, open **Settings → Environment Variables** and add the variables listed in [.env.example](./.env.example).
6. Redeploy, submit a test enquiry, and check that the row appears in the sheet.

`npm run dev` and `npm run preview` do not run the function. To test it locally, use `npx vercel dev`.

## Edit the site

Add approved WhatsApp numbers to `whatsappContacts` in `src/data/site.js`, for example `{ label: 'WhatsApp Armenia', number: '+374 …' }`. The first entry is used by the WhatsApp buttons. While the list is empty, those buttons lead to the enquiry form.

Edit business details in [src/data/site.js](./src/data/site.js). Image sources and licences are listed in [PHOTO_CREDITS.md](./PHOTO_CREDITS.md).
