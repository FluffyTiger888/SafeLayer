# SafeLayer

**Aethermind 2026 · Round 1 · Frontend prototype**
**Track:** Medical and Healthcare · **UN SDG target:** 3.8 (access to quality essential health services)

**Live prototype:** https://fluffytiger888.github.io/SafeLayer/

SafeLayer is a bilingual (English / বাংলা) skin-care guide. It helps people find their skin type, answer three short questions about their skin, and get a simple care routine with matching products. It also has an animated skin-type guide and downloadable care sheets.

> **Project status: front-end prototype (Round 1).** As the Round 1 rules ask, this repository holds only the frontend. There is no backend, database or integration code yet. Log in, app download, checkout and skin analysis are simulated, and brand, products, prices and ratings are sample content. This site does not give medical advice.

## Problem

- Many people in Bangladesh choose skin products from ads or friends, without knowing their own skin type. Wrong products can cause breakouts, dryness and irritation.
- Dermatologists are expensive and hard to reach outside big cities, and most skin-care content online is in English only.

## Solution

- **Learn your skin type:** a 40-second animated guide explains the bare-face test and the signs of oily, dry, combination and sensitive skin.
- **3-question skin check:** age and gender, skin type, main concern, with optional photo or voice note.
- **Simple routine:** the result suggests matching products and a morning and night routine.
- **Bangla and English:** every main page switches language with one button.
- **Safe by design:** the result reminds users that it is not a diagnosis and to see a dermatologist for ongoing problems.

## How to use the prototype

1. Open the live link (or run it locally, see **Getting Started**).
2. On the front page, play the skin-type video or use the arrows to change chapters.
3. Click **Answer 3 skin questions**, fill the 3 steps and press the result button.
4. Add products to your routine bag, or browse **Formulations**.
5. Use the **বাংলা** button at the top to switch language.
6. On **Download**, download the free skin guides.

## Features

| Feature | What it does |
|---|---|
| Bilingual UI | Switches between English and Bangla with one button |
| Skin type explainer | 40-second canvas animation with 4 chapters, subtitles, scrubber and sound chimes |
| 3-question consultation | Age and gender, skin type, skin concern |
| Attachments | File upload, camera capture and voice note recording |
| Recommendations | Suggests 2 products based on the selected skin type |
| Regimen bag | Add and remove products, see quantity and total |
| Skin guides | Downloads 3 guides as `.txt` files |
| Auth modal | Sign up / log in screen (demo only) |
| Member profile | `profile.html`: skin overview, AM/PM checklist, consultations, regimen, orders and settings (sample data) |

## Tech Stack

- HTML5, CSS3, vanilla JavaScript
- Main pages: own stylesheet (`home.css`) and inline [Lucide](https://lucide.dev/) icons
- Profile page: [Tailwind CSS](https://tailwindcss.com/) (Play CDN) and Lucide (CDN)
- Google Fonts
- Browser APIs: Canvas, Web Audio, MediaDevices, MediaRecorder

## Getting Started

```bash
git clone https://github.com/FluffyTiger888/SafeLayer.git
cd SafeLayer
python3 -m http.server 8000
```

Open <http://localhost:8000>.

You can also open `index.html` directly, but camera and microphone work reliably only on `localhost` or HTTPS. An internet connection is needed for the fonts and the profile page's CDN libraries.

## Project Structure

```text
SafeLayer/
├── index.html                  # Home: video, headline, log in
├── consultation.html           # 3-step skin consultation
├── formulations.html           # Products
├── download.html               # App and skin guides
├── profile.html                # Member skin profile page
├── assets/
│   ├── img/                    # Product renders and wall background
│   ├── css/
│   │   ├── home.css            # Styles for the four main pages
│   │   └── styles.css          # Profile page styles
│   └── js/
│       ├── tailwind.config.js  # Theme colours and fonts
│       ├── utils.js            # Shared helpers
│       ├── icons.js            # Inline icons
│       ├── i18n/
│       │   ├── en.js           # English strings
│       │   ├── bn.js           # Bangla strings
│       │   └── i18n.js         # Language switching
│       ├── data/
│       │   ├── formulations.js # Product catalogue
│       │   ├── guides.js       # Downloadable guide text
│       │   └── video-chapters.js
│       ├── ui.js               # Mobile menu, toast
│       ├── auth.js             # Auth modal (demo)
│       ├── video.js            # Canvas explainer
│       ├── media.js            # Upload, camera, voice
│       ├── consultation.js     # Form and result card
│       ├── downloads.js        # Guide and app downloads
│       ├── shop.js             # Product grid and bag
│       └── main.js             # Startup
├── docs/
│   ├── SRS.md                  # Software Requirements Specification
│   └── ARCHITECTURE.md         # Code design and how to extend it
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## Deploy on GitHub Pages

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main`, folder `/ (root)`, then **Save**.

The site will be available at `https://fluffytiger888.github.io/SafeLayer/`.

## AI, API and Library Disclosure

**AI tools used**

| Tool | What we used it for |
|---|---|
| Claude (Anthropic) | Writing and fixing the HTML, CSS and JavaScript; page design and layout; English and Bangla text; README and docs; proposal and pitch video draft |
| Claude-written renderer | The product pictures in `assets/img/` are 3D renders made with a small path-tracing program that Claude wrote. They are not photos of real products. |

The pitch video was made from slides and site screenshots generated with Claude. *Add any other AI tool your team used.*

**APIs:** no external API. The site uses only browser APIs: Canvas, Web Audio, MediaDevices (camera), MediaRecorder (voice note), sessionStorage and localStorage.

**Libraries and assets**

| Name | Used for | License |
|---|---|---|
| [Tailwind CSS](https://tailwindcss.com/) Play CDN | Profile page styles | MIT |
| [Lucide](https://lucide.dev/) icons | Icons | ISC |
| [Google Fonts](https://fonts.google.com/): DM Sans, Hind Siliguri, Marcellus (main pages); Cormorant Garamond, Plus Jakarta Sans, Noto Sans Bengali, JetBrains Mono (profile page) | Fonts | SIL OFL |

## Known Limitations

- No server or database. The demo user, bag and consultation result are kept only in the browser tab (`sessionStorage`). Attachments and unfinished answers are lost when you leave the page.
- The profile page shows sample scores, records and orders. After logging in (click your name in the top bar to open it), only the name and email are yours.
- The profile page has its own language switch and parts of it stay in English.
- The log in form does not check passwords or create accounts.
- The text "Encrypted clinical intake" and "4.9 Clinical User Rating" on the page are placeholders. Remove or change them before any real launch.
- The App Store / Google Play buttons and QR code do not link to a real app.
- Recommendations depend only on skin type. Age, gender, concerns and attachments do not change the products.
- Downloaded guides are in English only.
- The profile page still uses the older design. Its Tailwind Play CDN and `lucide@latest` are meant for prototyping. Use a build step and pinned versions in production.

## Documentation

- [Software Requirements Specification](docs/SRS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)

## বাংলা সারসংক্ষেপ

এটি একটি দ্বিভাষিক স্কিনকেয়ার ওয়েবসাইটের ফ্রন্ট-এন্ড প্রোটোটাইপ। এতে ত্বকের ধরন চেনার অ্যানিমেটেড গাইড, ৩টি প্রশ্নের স্কিন কনসাল্টেশন, প্রোডাক্ট সাজেশন এবং ডাউনলোডযোগ্য গাইড আছে। লগ ইন, অর্ডার ও অ্যাপ ডাউনলোড শুধু ডেমো। এটি চিকিৎসা পরামর্শ নয়।

## License

Released under the [MIT License](LICENSE).
