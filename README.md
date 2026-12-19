# Homefolio

A mobile-first, responsive home inventory and maintenance PWA prototype.

## Features

- Household overview and total purchase-value summary.
- Asset inventory with room filters and search.
- Asset detail, local photo upload, add/edit/delete.
- Purchase and warranty expiration tracking.
- Maintenance tasks with completion state and reminder dates.
- Local persistence and JSON export.
- PWA manifest, app icons, and service worker for the core interface.

## Run locally

No build or dependencies are required.

```bash
python3 -m http.server 8080
```

Open http://localhost:8080. The service worker works on localhost or HTTPS. When deploying, serve the project directory as the static document root. The relative manifest and service-worker paths also support a subdirectory deployment.

## Project structure

```text
index.html             Application shell
style.css              Mobile-first responsive design
app.js                 Application state, rendering, interactions
manifest.webmanifest   PWA metadata
sw.js                  Offline app-shell cache
icon.svg               Original Homefolio icon
icon-192.png           App icon
icon-512.png           App icon
assets/                Locally stored demonstration photos
```

## Prototype scope

This is a functional frontend preview. Sample property data and values are fictional. All changes are stored in the browser, not a backend. There is no authentication, shared account, notification delivery, cloud backup, or native iOS/Android bundle. Installability varies per platform.

Currency selection only changes the label; it does not convert amounts. Do not store sensitive household records in this prototype without appropriate storage security and backup.

## Demo images

The two locally included interior photos are from Unsplash:
- [Living room with a flat screen TV](https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-flat-screen-tv-Edh4JkeRom8)
- [Living room with a flat screen TV](https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-flat-screen-tv-FD6gK8u5_Lo)

The original private prototype also used retail reference photographs. This public repository references them by URL rather than redistributing the image files: Hoog Furniture (chair), Weboproducts/Pinshop (espresso machine), Balay (washer), and Ljus-butiken (lamp). Those demo thumbnails may require internet access or become unavailable. Replace them with your own photographs or appropriately licensed assets before a production release.

The Homefolio code and original app icon are separate from third-party image rights.
