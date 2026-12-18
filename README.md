# PrasantUniverse personal website

A responsive, space-themed personal academic portfolio for Prasant Kumar Behera. Version 2 adds subtle cosmic motion, scroll-triggered section reveals, richer academic-enrichment cards, an expanded About section, and LinkedIn links.

## Files
- `index.html` — website content and structure
- `styles.css` — responsive visual design
- `script.js` — mobile navigation, current-year footer and scroll-reveal animation
- `favicon.svg` — browser tab icon
- `prasant-profile.webp` — your supplied profile photo
- `certificate-*.webp` — supplied certificate images used in the Certificates section

The site intentionally omits a Projects section and does not publish your phone number. Version 3 adds your portrait, certificate gallery, Discord username copy button, curated NASA/ISRO milestones with source links, quotations from Richard Feynman and Isaac Newton, and a more atmospheric hero. The certificate gallery includes the four certificate images supplied in the conversation.

## Preview locally
1. Extract the ZIP.
2. Open `index.html` in a browser.
3. For a local development server, open this folder in VS Code and use the Live Server extension.

## Publish with GitHub Pages
1. Sign in to GitHub or create an account at https://github.com.
2. Create a new **public** repository, for example `prasantuniverse`.
3. Upload `index.html`, `styles.css`, `script.js`, and `favicon.svg` to the repository root.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch `main` and folder `/ (root)`, then Save.
7. GitHub will show a `https://YOUR-USERNAME.github.io/prasantuniverse/` address when deployment completes.

## Connect prasantuniverse.com
Do this after the GitHub Pages site is live:
1. In the repository, open **Settings → Pages → Custom domain**.
2. Enter `prasantuniverse.com` and save.
3. At your domain registrar, open DNS management and add:
   - A record, host `@`, value `185.199.108.153`
   - A record, host `@`, value `185.199.109.153`
   - A record, host `@`, value `185.199.110.153`
   - A record, host `@`, value `185.199.111.153`
   - CNAME, host `www`, value `YOUR-USERNAME.github.io`
4. Replace `YOUR-USERNAME` with your actual GitHub username. Remove conflicting A/AAAA/CNAME records for `@` or `www` if the registrar's instructions indicate they conflict.
5. Wait for DNS propagation. Return to GitHub Pages and enable **Enforce HTTPS** once it becomes available.

DNS interfaces vary by registrar. Follow GitHub's current custom-domain documentation and your registrar's instructions. Do not publish registrar account credentials or verification codes.

## Before going public
- Confirm the public email address is correct.
- Consider whether you want your city displayed publicly.
- Add your own photograph only if you want one; the current hero artwork is CSS-generated and needs no external image.
- Check the dates and official names of every workshop/course against your certificates.
- This first version intentionally has no Projects page/section.


## Version 3 additions
- Your supplied portrait (`prasant-profile.webp`) appears in the header and hero.
- Four supplied certificates appear in a clickable certificate gallery.
- Academic enrichment descriptions include learning details visible in the shared certificates and LinkedIn screenshots.
- Discord username is displayed with a copy button (a Discord username alone is not a stable public profile URL).
- NASA and ISRO milestone cards link to official updates; snapshot date is 18 December 2026.
- Quotes from Richard Feynman and Isaac Newton are included with source attributions.


## Version 4 changes
- Replaced the large hero portrait with a full-width NASA Carina Nebula background.
- Added a dark, layered starfield, animated comets and gentle scroll parallax.
- Added word-by-word reveal transitions to the hero and section headings.
- Added official NASA and ISRO imagery to the space-milestones cards.
- Expanded the skills list with all topics visible in the user's supplied screenshots.
- The small profile avatar remains in the header and footer.


## Version 5 motion refinement
- Replaced the long, paint-heavy comet sweeps with short, staggered transform-only glides.
- Removed comet blur filters and reduced the comet trail intensity.
- Changed star movement to a GPU-friendly translated layer rather than animating background positions.
- Changed scroll parallax from background-position repainting to transform-only movement.
- Added a slow, subtle nebula drift for a cinematic background.


## Version 6 — research portfolio update
- Added a slowly rotating decorative planet to the home hero; it fades away after the hero scrolls out of view.
- Added restrained translucent glass styling to cards and panels.
- Added a Research & Publications section and a COSMOS AI experience card linking to https://www.cosmosatlas.space/.
- Added the four supplied DOCX research documents as downloadable resources.
- Described the works as a narrative review and literature-based/explanatory reports, not as peer-reviewed publications.


## Version 7 — cinematic COSMOS-inspired hero
- Reworked the homepage intro with a full-bleed, rotating space-image slideshow.
- Added slow cinematic zoom, crossfade transitions, scene labels and cyan call-to-action styling inspired by the supplied reference video.
- Rotating scenes feature Earth, moon/space, nebula and deep-space imagery.
- Kept the research, experience, certificates, milestones and education sections intact.
- Slideshow pauses when the browser tab is hidden and respects reduced-motion preferences.


## Version 8 — Research & Discovery imagery
- Added four topic-matched visual headers to the research cards: dark matter, cosmic microwave background, semiconductor/radiation effects, and satellite AI.
- Preserved the research document downloads and existing portfolio sections.
- Images are loaded from external image hosts, so they require an internet connection.


## Version 9 — foundations story and research image fix
- Added a personal origin-story card to the Building My Foundations section, based on Prasant's own reflection about childhood curiosity, comets, stars, science exhibitions and the questions that led him to physics.
- Refined the section label to make the beginning of the journey feel more personal.
- Replaced the broken Cosmic Microwave Background image with NASA's official Planck CMB image asset.
- Added a graceful dark visual fallback for research images if an external image host is unavailable.
