# Architecture

## Overview

A static, client-side application. Each HTML page holds its own markup and loads the same classic (non-module) scripts, so the site also works when opened straight from disk. Functions are global because the markup calls them through `onclick` and similar attributes.

## Script Load Order

Order matters. Keep it the same on every page. `main.js` and the feature files skip parts that a page does not have.

```mermaid
flowchart TD
    U[utils.js] --> C[icons.js]
    C --> I[i18n: en.js, bn.js, i18n.js]
    I --> D[data: video-chapters, formulations, guides]
    D --> F[features: ui, auth, video, media, consultation, downloads, shop]
    F --> M[main.js]
```

## Modules

| File | Responsibility | State it owns |
|---|---|---|
| `i18n/i18n.js` | Language switching | `currentLang` |
| `auth.js` | Auth modal and navbar badge | `authMode`, `currentUser` |
| `video.js` | Canvas animation, subtitles, chimes | `videoTime`, `isVideoPlaying`, `activeChapterIndex` |
| `media.js` | Upload, camera, voice recorder | `attachments`, `cameraStream`, `mediaRecorder` |
| `consultation.js` | 3-step form and result card | `currentStep`, `lastResult` |
| `shop.js` | Product grid and bag | `bag`, `productFilter` |
| `profile.html` (inline script) | Member profile page | `profileLang`, voice playback state |
| `downloads.js` | Guide files and app modal | none |
| `ui.js` | Mobile menu, toast, dialogs, scroll effects | none |

## Pages

| Page | Content |
|---|---|
| `index.html` | Explainer video, headline, log in card |
| `consultation.html` | Skin type shortcuts, 3-step form, result, guide popup |
| `formulations.html` | Product filters and grid |
| `download.html` | App card and skin guides |
| `profile.html` | Member profile |

The header, footer, log in dialog and bag are repeated in each page, so change them in all four.

State shared between pages through `sessionStorage`: `dermaDemoUser` (name and email), `dermaDemoBag`, `dermaDemoResult`. The language is kept in `localStorage` (`dermaLang`).

## Consultation Flow

```mermaid
sequenceDiagram
    actor User
    participant Form as consultation.js
    participant Media as media.js
    participant Shop as shop.js
    User->>Form: Select age, gender, skin type, concern
    User->>Media: Add photo, file or voice note
    Media-->>Form: attachments list
    User->>Form: Submit
    Form->>Form: Map skin type to 2 products
    Form-->>User: Show result card
    User->>Shop: Add to regimen
    Shop-->>User: Update count and total
```

## How to Extend

### Add a Product

Add an object to `assets/js/data/formulations.js` and put its picture (4:5, for example 800×1000) in `assets/img/`. It appears in the grid automatically. To recommend it, add its `id` to `mapBySkinType` in `consultation.js`.

### Add or Change Text

1. Give the element a `data-i18n="my_key"` attribute (or `data-i18n-placeholder` for placeholders).
2. Add `my_key` to both `i18n/en.js` and `i18n/bn.js`.

Translation replaces the element's inner HTML, so put the attribute on the element that contains only the text.

### Connect a Backend

| Place | Replace with |
|---|---|
| `handleAuthSubmit` in `auth.js` | Call to an authentication API |
| `submitConsultation` in `consultation.js` | Upload of answers and attachments |
| Reserve button in the bag dialog | Order API |

Never trust values from the browser on the server; validate them again there.
