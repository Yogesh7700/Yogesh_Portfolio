# Yogesh MS — Editable Frontend Portfolio

A responsive static portfolio built with HTML, CSS and vanilla JavaScript. The public website and private local editor are deliberately separated.

## Folder layout

- `public/` — deploy this folder only. It contains the website visitors can see.
- `editor-local/` — keep this folder on your own computer. It contains the visual editor and should **not** be uploaded to public hosting.

## Run the website

1. Open `public/index.html` with VS Code Live Server (recommended), or open it directly in a browser.
2. The site has no public edit link or phone number. Visitors can only view the portfolio.

## Edit your portfolio

1. Open `editor-local/admin.html` locally in your browser.
2. Update your profile, skills, projects or education and click **Save changes**.
3. Click **Export data file**.
4. Replace `public/js/portfolio-data.js` with the exported file.
5. Deploy the `public/` folder again to publish your changes.

The visual editor saves a draft in your browser's local storage. It is a local static editor, not a hosted CMS. Do not upload `editor-local/` to GitHub Pages, Netlify, or another public web root. A true online CMS would need server-side authentication and storage.

## Code editing

Edit `public/js/portfolio-data.js` directly to update the content without using the visual editor. Layout and styling live in `public/index.html` and `public/css/style.css`.

## Solar system and stars

`public/js/space.js` draws the stars and the orbiting skills. Every entry in `skills` appears on one of three orbits.

## Before publishing

- Deploy only `public/`.
- Add only projects you have actually built and can explain.
- Check email and social links.
- Test desktop and mobile layouts.
