# declansmith.ca

GitHub Pages serves these files directly. Open index.html in a browser to preview the pages. Use a local HTTP server to test shared theme storage across pages.

## Add a project

1. Create projects/your-project/index.html and keep its images, videos and documents alongside it. Use lowercase names with hyphens.
2. Copy the page shell from an existing project. Keep the empty header and footer for js/site.js. All pages share header and footer sizing in css/site.css. The home class selects homepage navigation. The detail class preserves the transporter layout's rounded tags.
3. Add a record in js/projects.js. Set visible to true to publish the card and use a lower order number to put it earlier. Paths are relative to the homepage. Hidden records and assets remain public.
4. Check both themes and the 768px and 900px breakpoints. Use css/site.css for shared variables and components, css/projects.css for project layouts, and the home and construction stylesheets for those pages.

## Existing links

Keep CNAME and the original resume URL. Root PNGs are compatibility copies for existing image links. New pages should use the files under projects only. The numbered HTML files redirect old bookmarks. Projects 2 and 3 originally contained identical placeholder content, so they share a destination until separate pages are ready.
