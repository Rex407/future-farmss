# Future Farms website with full CMS

Next.js 15.1.9 + React 19.0.1 (patched), Neon Postgres for all text, Vercel Blob for images.
Everything on the website is read from the database. Edit in `/admin` and the website updates immediately.

## 1. One-time setup
1. **Neon database**: create a free project at neon.tech and copy the connection string.
2. **Vercel Blob (images)**: in your Vercel project open Storage, create a Blob store and copy `BLOB_READ_WRITE_TOKEN`.
   (If you use Cloudinary instead, skip this and paste image links in the admin.)
3. Copy `.env.example` to `.env.local` and fill in every value.
   `AUTH_SECRET` can be any random text of 32+ characters.
4. Run:

       npm install
       npm run db:setup     # creates the tables and loads the current Future Farms content (run once)
       npm run dev          # website: http://localhost:3000   admin: http://localhost:3000/admin

## 2. Deploy
Push to GitHub, import on Vercel, add the same five environment variables in Project Settings, then Deploy.
Use the same Neon database, so you do not need to run `db:setup` again.

## 3. Using the admin (/admin)
Each section in the left menu has a form for its headings and text, and (where relevant) a list of items.
- Lists: search, Add new, Edit, Delete (asks to confirm), up/down arrows to reorder, Hide/Show, and an order number in the form.
- Every section has "Show this section on the website". A section with no visible items is hidden automatically.
- Images: Upload, Replace, Remove, or paste a link. JPG, PNG, WebP or GIF up to 5 MB.
- Contact Messages: messages from the website form arrive here. Mark read, reply on WhatsApp, delete.

## Good to know
- **Team, Projects and FAQ start empty** and stay hidden, because there is no real content to load for them yet.
  They appear as soon as you add the first item. After adding Projects, add a link in "Menu links" pointing to
  `#our-projects` (Team: `#team`, FAQ: `#faq`).
- The starting photos live in `public/images`. Replace them in the admin; new ones are stored in Blob.
- Replacing or removing an image in the admin does not delete the old file from Blob storage.
- Small interface labels (such as "Learn More", "Close", footer column titles, form field labels) belong to the design
  and are edited in `components/FutureFarmsSite.js`.
- Login is a single admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD`. To change the password, change the variable and redeploy.

## Files
- `lib/schema.mjs`: every editable field. Add a field here and it appears in the admin and the API.
- `lib/seed.mjs`: starting content. `lib/data.js`: database to website data.
- `components/FutureFarmsSite.js`: the page design. `components/admin/`: admin screens. `app/api/`: API routes.
