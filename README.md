# CyberRef website

The landing page and documentation for [CyberRef](https://github.com/toyosee/cyberref-releases), built with React and Vite.

## Work on it

Needs Node 22 or newer.

```sh
npm install
npm run dev      # local preview with live reload
npm run build    # writes the finished site to dist/
npm run preview  # serves dist/
```

## Deploy on Netlify

Choose **Add new project**, import this repository, and deploy. `netlify.toml` already holds the build settings.

Netlify gives the build the site's address in `URL`. The sitemap and the preview shown when someone shares a link need it. To see them locally, run `URL=https://example.com npm run build`. The preview image is `public/preview.png`, 1200 x 630.

## Contact and legal pages

- The WhatsApp number is in `src/contact.js`.
- The privacy policy, terms and FAQ are in `src/pages/Info.jsx`. The home page asks GitHub for the download count (`src/DownloadCount.jsx`), and the policy says so. If you add analytics, a form service or anything that sets cookies, update the privacy policy first.

## When a new version of CyberRef ships

1. Edit `src/release.js`: version, file sizes and checksums. If only some systems got new files, set `otherVersion` for the rest. Every download link uses it.
2. Run `npm run sync -- ../cyberref` with the app's source beside this folder. It refreshes `src/data/catalog.json`, which holds the command counts, samples lab outlines, guide titles and quiz topics.
3. Update “New in version” in `src/pages/Landing.jsx`. Add the changes to `Releases`, and update `Troubleshooting` if bugs were fixed or found, both in `src/pages/Guide.jsx`.
4. If the app looks different, replace the screenshots in `public/shots/`.

The site deliberately shows only samples of the commands and leaves the step commands out of the lab outlines. The complete content is in the app.
