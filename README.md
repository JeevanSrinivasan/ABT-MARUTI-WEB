# ABT Maruti Landing Pages — Frontend Prototype

Local React + Vite demonstration recreating the **ABT Maruti Sales** and **ABT Maruti True Value** landing pages, integrated with a single unified **Admin Panel** for managing both pages locally.

## Folder Structure

```text
ABT-LANDING-PAGES/
├── sales/         # Unified Sales + True Value + Single Admin Panel Vite app (port 5173)
├── true-value/    # True Value components, styles & standalone Vite app (port 5174)
├── shared/        # Shared TopUtilityBar, Navbar, Footer, DemoNoticeModal, tokens.css, useReveal
└── README.md
```

## Running Locally (First-Time Team Setup)

Run `npm install` inside `sales/` (and optionally `true-value/`), then start the unified portal (Sales + True Value + Single Admin Panel) from VS Code terminal:

```powershell
cd ABT-LANDING-PAGES\sales
npm install
npm run dev
```

Open **`http://localhost:5173`** in Chrome:
- **Sales ↔ True Value:** Clicking **True Value** anywhere on Sales opens the True Value page in-app; clicking **Arena**, **Nexa**, or **ABT Maruti Home** switches back to Sales.
- **Single Admin Panel:** Click **Admin Login** (top bar) or **Admin Portal** (footer) using:
  - **Username:** `ABTHUB`
  - **Password:** `ABT1984`
- **Multi-Device / VS Code Port Forwarding Sync:** Admin edits sync automatically across browser tabs and forwarded VS Code tunnel devices via local `localStorage` + Vite's `/__abt_store` middleware (`.abt-demo-store.json`, zero external database needed).

*(Optional standalone True Value app can also be installed and run separately on port `5174` from `true-value/` with `npm install` then `npm run dev`.)*

## Implemented Admin & Frontend Features

- **Live Local Persistence (`localStorage` + Vite `/__abt_store` sync):** All Admin edits and captured form enquiries persist locally and sync across forwarded devices, with **Reset Defaults** to restore initial content anytime.
- **Hero Carousel (Sales & True Value):** Multi-slide carousels on both Sales and True Value, clickable slide cards, **Add Hero Slide**, **Click-to-Edit** with **Save Changes / Cancel**, **Choose File** banner image upload (`≤ 2 MB` auto-compression), and left-aligned wide layout on True Value when a showroom background banner is active.
- **Vehicles (Arena & Nexa) & True Value Certified Stock:** Add forms with **Category Type** & **Variant** dropdowns, **Listed Date** calendar picker, **Choose File** image upload (`≤ 2 MB` auto-compression), auto-clearing on submit, and clickable vehicle cards with **Save Changes / Cancel** on both Sales and True Value.
- **Showrooms & Contact (Arena & Nexa) + True Value Branches:** **Add Location** forms with Channel dropdown (`Arena` / `Nexa`), Virtual Contact Number, **Place**, **Google Maps Location Link**, **24-hour Working Hours** dropdowns, front-view photo upload (`≤ 2 MB`), clickable cards with **Save Changes**, plus editable **Arena & Nexa Instagram** links in the Footer Direct Contact column.
- **Unified Enquiries & Leads (Separated Clickable Cards):** Dedicated clickable **Sales Leads** and **True Value Leads** cards separating Sales new-car quotes from True Value buy/sell/exchange/test-drive enquiries, with status updates (`New`, `Contacted`, `Test Drive Scheduled`, `Closed`).

## Production Build Verification

```powershell
cd sales; npm run build
cd ..\true-value; npm run build
```
