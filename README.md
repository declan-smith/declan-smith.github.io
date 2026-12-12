# declansmith.ca

GitHub Pages serves these files directly. Open index.html in a browser for a quick preview. Use a local HTTP server from this directory to test navigation and shared theme storage under one origin. No build step is required.

## Shared design

- css/site.css defines the two palettes, Inter typography, spacing, navigation, buttons, tags and footer. The Latin variable font and its license are in fonts/.
- js/site.js restores the saved theme before paint and builds the header and footer. Load it in the head before the stylesheets. Each page needs a header, a main element and a footer with id="contact". The home body class keeps navigation on the homepage. Other pages receive a back link inside main.
- css/home.css, css/projects.css and css/construction.css style the corresponding layouts.

## Add a project

1. Create projects/your-project/index.html and keep its images, videos and documents alongside it. Use lowercase names with hyphens.
2. Copy an existing project page and update its title, image descriptions and content. Choose the project-hero, metrics, two-column, project-section, image-gallery, summary-card, contribution-card and callout-box layouts as needed.
3. Add a record to js/projects.js with title, description, tags, image, url, visible and order. The category is optional. Paths are relative to the homepage. Lower order numbers appear first. Hidden cards are excluded from the grid, but their files remain public.
4. Check light and dark themes, navigation by keyboard, and narrow, tablet and desktop layouts. One published project uses a wide card on larger screens. Additional cards automatically form a grid.

## Existing links

Keep CNAME and the original resume URL. Root PNGs preserve existing image links. New pages should reference the copies under projects/. The numbered HTML files redirect old bookmarks. Projects 2 and 3 originally contained identical placeholder content, so they share a destination until separate pages are ready.
