# Suryakanth R · Freelance portfolio

Serve the contents of dist with any static web host. The site uses local fonts, illustrations, client imagery and live homepage captures. No build step or API keys are needed.

## Editing

- Edit the introduction, contact details, and service dropdown in dist/index.html. Keep the email address synced with dist/studio.js.
- Projects, roles, FAQs and service descriptions are in dist/work.js. Keep project IDs stable for direct links such as #project/volatus and #project/yumi. The work count is calculated automatically.
- Project dialogs, the contact form and navigation are in dist/studio.js. The contact form prepares a mailto draft or copies the brief to the clipboard.
- Shared styles and responsive layouts are in dist/studio.css. Motion respects reduced-motion preferences.
- Volatus and Yumi Kids use desktop screenshots of the clients’ homepages captured December 13, 2026. Replace the WebP files in dist/captures to update them. Each screenshot measures 1333 × 825 pixels. Website links go to the client domains. The drone and backpack covers are portfolio artwork made for this site. Client marks, product images and screenshots belong to their respective owners.

For local development, serve dist over HTTP. Clipboard sharing and direct project links work best on HTTPS or localhost. The source zip excludes hosting account configuration.

## Project computer

The hero uses terminal.css and terminal.js. The screen responds to swipes, the physical-style buttons and keyboard arrows when focused. The sound dial is off by default. The first two projects use illustrations with canvas overlays. The other eight share original pixel art and motion between the computer and panorama using dist/worlds.js. Keep terminal.webp at the original aspect ratio so the controls align. The animation pauses off screen, while a case study is open, or while the page is hidden. It respects reduced motion.

## Panorama

The hero ends in a layered pixel landscape drawn by dist/horizon.js. Selecting Yumi Kids on the computer switches to the rainbow scene. The mountain scene is the default. Each of the remaining eight projects has its own panoramic composition. The canvas pauses off-screen and when the tab is hidden, and renders still when reduced motion is preferred. The dark foreground matches the background of the projects section in dist/studio.css.

## Services

The five service keys in #services use dist/services.css, dist/services.js and dist/objects.js. Edit their labels, descriptions and work examples in dist/work.js. Keep each need value identical to its contact form option. The order of the canvas models and colors follows the order of the services.

Vertical scrolling advances through the services in order. The console stays in view until the last service, with an optional Show all list. Short viewports and reduced motion use the full list automatically. To adjust the length of each step, edit the step calculation in layout() in dist/services.js. The keys, keyboard arrows and horizontal swipes also jump to a service. Each example opens the corresponding case study, demo, repository or experience entry. The contact link carries the current service into the project brief. Rendering pauses when hidden, outside the viewport or behind a case study. Reduced motion keeps all models still.

## Adding a website to Selected work

Append an entry to the sites array in dist/work.js. Copy a standard entry such as Pahadi Treks. Set a unique lowercase id, full name, short thumbnail name, type, url without https://, one-sentence summary and longer intro. Save a landscape homepage screenshot as dist/assets/<id>.webp. A wide image around 1440 × 800 works well. Keep Volatus and Yumi Kids in the first two slots for their special illustrations and captured galleries.

The reel, five-item index, hero computer, project dialogs, navigation and totals all use this same array. A new website displays its screenshot on the computer and uses the mountain panorama until custom artwork is added to dist/worlds.js. Reel tints and page size are in dist/showcase.js. Responsive filmstrip sizing is in dist/showcase.css.

## Software & AI

The desktop in dist/desktop.js uses the AI Media Renamer entry followed by the software array from dist/work.js. Keep the eight icons, labels, accent colors and examples in the same order. The controls demonstrate each project's concept with local sample data. They do not upload files, call AI models, transmit alerts, store user data or send messages. The title-bar reset button restores the active example to its initial state. Style rules are in dist/desktop.css. The original pixel-art background is drawn by dist/skyline.js and pauses when offscreen, hidden, behind a project dialog or when reduced motion is requested.
