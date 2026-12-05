# Software Requirements Specification (SRS)

**Project:** SafeLayer, a bilingual botanical skincare website
**Version:** 1.0
**Date:** 4 December 2026

## 1. Introduction

### 1.1 Purpose

This document describes the functional and non-functional requirements of the SafeLayer web application. It is intended for developers, testers and project reviewers.

### 1.2 Scope

The application helps a visitor identify their skin type, answer a short consultation and see suggested products. Version 1.0 is a client-side prototype: it has no server, database, payment system or real diagnostic engine.

### 1.3 Definitions

| Term | Meaning |
|---|---|
| SRS | Software Requirements Specification |
| i18n | Internationalisation (multi-language support) |
| Regimen bag | The shopping bag of selected products |
| Consultation | The three-question skin intake form |
| Implemented | Works as described |
| Simulated | The interface exists, but no real operation happens behind it |

### 1.4 References

- [README](../README.md)
- [Architecture](ARCHITECTURE.md)

## 2. Overall Description

### 2.1 Product Perspective

A single-page static website that runs entirely in the browser. It loads Tailwind CSS, Lucide icons, Google Fonts and product images from external services.

### 2.2 Product Functions

- Switch between English and Bangla
- Watch an animated skin type guide
- Complete a skin consultation with optional attachments
- Receive product suggestions
- Manage a regimen bag
- Download skin guides
- Use a demo sign up / log in screen
- View a member skin profile page (sample data)

### 2.3 User Classes

| User | Description |
|---|---|
| Visitor | Browses, watches the guide, completes the consultation, downloads guides |
| Demo user | A visitor who has entered a name or email in the auth modal. Has the same functions as a visitor |

### 2.4 Operating Environment

- Current versions of Chrome, Edge, Firefox and Safari
- Desktop, tablet and mobile screens
- Internet connection
- HTTPS or `localhost` for camera and microphone

### 2.5 Constraints

- HTML, CSS and vanilla JavaScript only
- No build step
- Must be deployable on static hosting such as GitHub Pages

### 2.6 Assumptions and Dependencies

- JavaScript is enabled.
- External CDNs and image hosts are reachable.
- The user grants permission before the camera or microphone is used.

## 3. Use Cases

```mermaid
flowchart LR
    V([Visitor])
    V --> U1(Switch language)
    V --> U2(Watch skin type guide)
    V --> U3(Complete consultation)
    V --> U4(Manage regimen bag)
    V --> U5(Download skin guide)
    V --> U6(Sign up or log in - demo)
    U3 -. optional .-> A1(Upload file)
    U3 -. optional .-> A2(Take photo)
    U3 -. optional .-> A3(Record voice note)
    U3 --> R(View suggested products)
    R --> U4
```

### UC-01: Complete a Consultation

| Item | Detail |
|---|---|
| Actor | Visitor |
| Precondition | The page has loaded |
| Main flow | 1. Enter age. 2. Select gender. 3. Select skin type. 4. Select concern tags or write a note. 5. Optionally add attachments. 6. Press **Generate My Skin Protocol**. |
| Alternate flow | If camera access fails, the browser file/camera picker opens. If microphone access fails, a placeholder voice note is added. |
| Postcondition | A result card shows a summary and 2 suggested products |

### UC-02: Reserve a Regimen

| Item | Detail |
|---|---|
| Actor | Visitor |
| Main flow | 1. Add products. 2. Open the bag. 3. Check quantity and total. 4. Press **Reserve Regimen**. |
| Postcondition | A confirmation message appears. No order is created (simulated). |

## 4. Functional Requirements

Priority: **H** high, **M** medium, **L** low.

### 4.1 Navigation

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-01 | The system shall show a fixed top navigation bar with links to each main section | H | Implemented |
| FR-02 | The system shall provide a collapsible menu on small screens | H | Implemented |

### 4.2 Language

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-03 | The user shall be able to switch between English and Bangla | H | Implemented |
| FR-04 | The system shall translate interface text, placeholders, video subtitles and product names | H | Implemented (see README limitations) |

### 4.3 Skin Type Explainer

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-05 | The system shall play a 40-second animation divided into 4 chapters | H | Implemented |
| FR-06 | The user shall be able to play, pause, scrub and jump to a chapter | H | Implemented |
| FR-07 | The system shall show subtitles for the current chapter | H | Implemented |
| FR-08 | The user shall be able to turn sound chimes on or off | L | Implemented |

### 4.4 Consultation

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-09 | The user shall enter an age from 13 to 100 by number field, slider (13 to 90) or quick buttons | H | Implemented |
| FR-10 | The user shall select a gender: Female (default), Male, or Non-binary / Other | M | Implemented |
| FR-11 | The user shall select a skin type: Oily, Dry, Combination (default), Sensitive or Normal | H | Implemented |
| FR-12 | The user shall be able to select multiple concern tags from 6 options | M | Implemented |
| FR-13 | The user shall be able to describe the concern in free text | M | Implemented |
| FR-14 | On submission, the system shall show a result card with 2 suggested products | H | Implemented |

#### Recommendation Rules

| Skin type | Step 01 | Step 02 |
|---|---|---|
| Oily | Phyto-Azelaic Clarity Drops | Snow Mushroom Osmolyte Dew |
| Dry | Ceramide-5 Lipid Concentrate | Snow Mushroom Osmolyte Dew |
| Combination | Phyto-Azelaic Clarity Drops | Ceramide-5 Lipid Concentrate |
| Sensitive | Lactobacillus Barrier Veil | Ceramide-5 Lipid Concentrate |
| Normal | Snow Mushroom Osmolyte Dew | Lactobacillus Barrier Veil |

Only the skin type affects the products. Other answers appear in the summary or are collected without analysis.

### 4.5 Attachments

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-15 | The user shall be able to attach an image, PDF or Word file, one per selection | M | Implemented (kept in the browser only) |
| FR-16 | The user shall be able to capture a photo with the camera, with a file picker as fallback | M | Implemented |
| FR-17 | The user shall be able to record and replay a voice note with a visible timer | M | Implemented; placeholder note if the microphone fails |
| FR-18 | The user shall be able to preview and remove attachments | M | Implemented |

### 4.6 Products and Regimen Bag

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-19 | The system shall list 4 products with name, purpose, price and image | H | Implemented |
| FR-20 | The user shall be able to add products to the bag and remove them | H | Implemented |
| FR-21 | The system shall show item count, quantities and total price | H | Implemented |
| FR-22 | The user shall be able to reserve the regimen | M | Simulated |

### 4.7 Downloads

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-23 | The user shall be able to download 3 skin guides as text files | M | Implemented |
| FR-24 | The system shall offer iOS and Android app downloads with a QR code | L | Simulated |

### 4.8 Authentication

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-25 | The user shall be able to switch between Log In and Sign Up | M | Implemented |
| FR-26 | The system shall authenticate the user | H | Simulated (no verification) |
| FR-27 | After submission, the navigation bar shall show the user's name and a log out button | M | Implemented |

### 4.9 Member Profile

| ID | Requirement | Priority | Status |
|---|---|---|---|
| FR-28 | After login, clicking the user's name shall open the profile page | M | Implemented |
| FR-29 | The profile page shall show skin overview, consultations, regimen, orders and settings | M | Implemented (sample data) |
| FR-30 | The user shall be able to edit profile details and change the profile photo | L | Implemented (not saved on a server) |

## 5. External Interface Requirements

### 5.1 User Interface

- Responsive layout: home page and member profile page
- Colour theme: alabaster, sage green and terracotta
- Modals for authentication, camera and app download; side drawer for the bag
- Short toast messages for feedback

### 5.2 Hardware Interfaces

- Camera (optional)
- Microphone and speaker (optional)

### 5.3 Software Interfaces

| Service | Used for |
|---|---|
| `cdn.tailwindcss.com` | Styling |
| `unpkg.com/lucide` | Icons |
| Google Fonts | Typography |
| `images.unsplash.com` | Product images |
| `placehold.co` | Fallback images |

### 5.4 Communication

Assets are loaded over HTTPS. The application sends no form data, files or recordings to any server.

## 6. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Usability | A first-time user should be able to finish the consultation without instructions |
| NFR-02 | Responsiveness | The layout shall work from 360 px wide screens to desktop |
| NFR-03 | Performance | Interface actions should respond without noticeable delay on a typical device |
| NFR-04 | Compatibility | The site shall work in current major browsers |
| NFR-05 | Accessibility | Icon buttons should have accessible labels (partly met in v1.0) |
| NFR-06 | Security | User-entered names and file names shall be escaped before display |
| NFR-07 | Privacy | Camera and microphone shall be used only after user action and browser permission |
| NFR-08 | Maintainability | Content, translations and logic shall be kept in separate files |

## 7. Data Requirements

All data is held in browser memory and cleared on refresh.

| Object | Fields |
|---|---|
| Product | `id`, `nameEn`, `nameBn`, `subEn`, `subBn`, `price`, `image`, `fallback` |
| Bag item | Product fields and `qty` |
| Attachment | `id`, `type` (`image`, `file`, `voice`), `name`, `url` |
| User (demo) | `name`, `email` |
| Video chapter | `start`, `end`, `enTitle`, `bnTitle`, `enSub`, `bnSub` |

## 8. Acceptance Criteria

| ID | Test | Expected result |
|---|---|---|
| AC-01 | Press the language button | Page text changes to Bangla; pressing again restores English |
| AC-02 | Play the explainer | Time advances and chapters change every 10 seconds |
| AC-03 | Choose Oily and submit | Azelaic Drops and Osmolyte Dew are suggested |
| AC-04 | Add Azelaic Drops twice and Osmolyte Dew once | Bag count is 3 and total is $250 |
| AC-05 | Press Download on any guide | A `.txt` file is saved |
| AC-06 | Deny microphone access and record | A placeholder voice note is added without errors |

## 9. Future Enhancements

- Backend API and database
- Real authentication with secure password handling
- Secure upload and consent flow for photos and voice notes
- Review of recommendation rules and health claims by a qualified dermatologist
- Order and payment system
- Real mobile application
- Remembering language choice and bag contents
- Keyboard focus handling in modals
