ANU JEWELS - WEBSITE
====================

QUICK START (nothing to install)
--------------------------------
Double-click:  START HERE - Open Website.bat
The finished site opens in your browser. It is one file, dist\index.html,
with all images, fonts and code inside, so it also works offline.


FOR DEVELOPERS (needs Node.js 18+ from https://nodejs.org)
----------------------------------------------------------
Run Dev Server.bat   Installs packages on first run, then starts a live dev
                     server at http://localhost:5173. Edits in src\ show instantly.
Build Website.bat    Rebuilds dist\index.html after you change anything.

Same thing from a terminal:
    npm install
    npm run dev       (live dev server)
    npm run build     (makes dist\index.html)


TECH
----
React 18 + Vite 6 + Tailwind CSS 3. Fonts: Cormorant Garamond and Manrope,
bundled locally (no Google request). vite-plugin-singlefile packs the build
into one HTML file.


WHERE THINGS ARE
----------------
src\data\site.js            All text, contact details, collections, WhatsApp links
src\assets\jewels\          All 43 design photos + hero, bridal and logo (WebP)
src\components\             One file per section (Hero, Collections, Lightbox ...)
src\index.css               Animations and custom styles
index.html                  Page title, SEO description, Open Graph, JSON-LD
public\og-image.jpg         Social share image

To add a design: drop e.g. cnc-11.webp into src\assets\jewels\ and raise
"count" for that collection in src\data\site.js. Then run Build Website.bat.


WHATSAPP LINKS (only these 5 open WhatsApp)
-------------------------------------------
1. Nav "WhatsApp" button
2. Hero "WhatsApp enquiry"
3. Final section "Start your custom design on WhatsApp"
4. Footer phone number
5. Lightbox "Enquire about this design on WhatsApp" (names the collection and design)
Every jewellery tile opens the in-page viewer instead.


HOSTING
-------
Upload the contents of the dist folder to any static host (Netlify, Vercel,
GitHub Pages, cPanel). Once you have a domain, add an og:image line in
index.html (there is a comment showing where) and rebuild.
