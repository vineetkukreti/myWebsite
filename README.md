# Vineet Kukreti — Personal Portfolio

An editorial portfolio with a working desktop-style project explorer. Static HTML, CSS and JavaScript; no frontend framework or build service is required to serve the site.

Live: [vineetkukreti.in](https://www.vineetkukreti.in/) · [Project explorer](https://www.vineetkukreti.in/work/)

## The experience

- A clear introduction, a 30-second project film, and direct access to the interactive desktop.
- Six desktop folders: current projects, all projects, AI/agents, healthcare, research, and videos.
- Animated windows with category browsing, search, project details, native video controls, back navigation, drag, minimize, maximize, restore and close. Touch layouts use a window fitted to the workspace.
- Selected case studies, Kafal AI, profile, all seven experience entries, education, tools, patent applications and contact links.
- Quick navigation with Ctrl/Command+K, native accessible dialogs, Escape handling, reduced-motion support and static content without JavaScript.
- The existing `/work/` catalog retains 85 entries and 28 project videos. The desktop reads this public catalog; it does not expose the owner’s actual filesystem.

## Preview locally

```sh
python3 -m http.server 8042
```

Open http://localhost:8042. Serve through HTTP so the desktop can fetch its catalog.

## Edit and build

```sh
python3 scripts/build-portfolio.py
python3 scripts/check-site.py
node --check js/portfolio.js
node --check js/desktop.js
```

- `data/profile.json`: preserved experience, education, patent and project source content.
- `data/expertise.json` holds the visible skill groups, examples and links. Run `python3 scripts/build-portfolio.py` after editing it.
- `components/desktop.html`: desktop interface markup.
- `scripts/build-portfolio.py`: generates the homepage from the profile, component and project catalog.
- `css/portfolio.css`: responsive editorial layout, typography and dialogs.
- `css/desktop.css`: workspace, folder, window and dock styling.
- `js/portfolio.js`: mobile navigation, video dialogs, command navigation, copy-email interaction, reveal motion and existing GA4 event tracking.
- `js/desktop.js`: public catalog, desktop navigation, media and window behavior.
- `work/`: generated project catalog, detailed pages, demos and animated overviews.

The previous `css/style.css` and `js/main.js` remain in the repository as legacy source. They are no longer loaded by the redesigned homepage.

The source used to generate the `/work/` catalog and Remotion videos is in the separate local `project-atlas` workspace. Its export script updates this repository’s `work/` folder. The main portfolio generator does not overwrite `work/`.

## Analytics

The existing GA4 property is retained. Events include resume downloads, project opens, video plays, desktop opens, desktop project opens and `engaged_30_seconds`. The latter counts visible-page time; it does not force a visitor to remain on the site or collect desktop search queries. QA browser checks block analytics requests.

## Deployment

GitHub Pages serves `main` from the repository root, with the existing custom-domain configuration in `CNAME`. Commit the generated homepage and related assets along with source changes. No npm or Python build runs on the host; Python is only needed when regenerating HTML locally.

Validation covers local links/media, one H1 per page, unique IDs, anchors and the sitemap. Browser verification covers desktop navigation and window controls, videos, command navigation, touch layouts, mobile menu, static content without JavaScript and reduced horizontal overflow at 375, 768 and 1440 pixels.
