# Changelog

## [1.6.0] - 2026-12-05

### Changed

- The website is now called SafeLayer: header, front page, footer, profile page, guides, documents and product labels.

## [1.5.0] - 2026-12-05

### Changed

- The website is now called VeriSkin: header, front page, footer, profile page, guides, documents and product labels.
- The skin type video went back to its simple animated outline.

## [1.4.0] - 2026-12-05

### Changed

- New front page: a sunlit studio wall, the brand name across the top, product pictures on both sides of the video, and the headline and log in card below.
- Product pictures are new studio-style 3D renders stored in `assets/img/`. They replace the linked stock photos.
- The page banners use the new product pictures.

## [1.3.0] - 2026-12-05

### Changed

- The one long home page is now four pages: home, `consultation.html`, `formulations.html` and `download.html`. The menu opens a page instead of scrolling.
- The home page shows only the explainer video, the brand name, the headline and the log in card.
- New look: peach, black and orange, DM Sans type, centred logo, arched tiles and product pictures.
- Old links such as `index.html#formulations` open the matching page.

### Added

- The skin type guide opens in a popup on the consultation page, so answers are not lost.
- The consultation result is kept while moving between pages.

## [1.2.0] - 2026-12-05

### Changed

- New home page design with a better mobile layout. Existing text and sections are kept.
- The consultation is shown as 3 steps with a progress bar.
- The home page no longer needs the Tailwind or Lucide CDNs.

### Added

- Skin type shortcuts, a home skin test, product filters and bag quantity buttons.
- The language choice and bag are remembered.

### Fixed

- Concern tags and an open result are now translated when the language changes.
- "Watch the guide" no longer pauses a playing video.

## [1.1.0] - 2026-12-04

### Added

- Member skin profile page (`profile.html`), opened by clicking the user name after logging in. The overview shows the skin score and consultations, the AM/PM tracker and recent orders side by side.

### Changed

- The demo login is now remembered while the browser tab stays open.

## [1.0.0] - 2026-12-04

### Changed

- Split the single HTML file into separate HTML, CSS and JavaScript files.
- Added project documentation.

### Fixed

- The explainer video could freeze with a console error right after pressing play at the start.
- User names and file names are now escaped before being shown on the page.
- Pressing "Done" while the microphone permission prompt was open could leave the microphone recording.
- The blinking dot beside "3-Step Consultation" disappeared after changing language.
