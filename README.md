<div align="center">

<img src="public/images/logo.png" alt="Mamela's Inn logo" width="220">

# Mamela's Inn — Website

**At Home Tayo**<br>
The guest website of a family-oriented inn in Kiamba, Sarangani, near the Celebes Sea.

![React](https://img.shields.io/badge/Library-React-61DAFB) ![Vite](https://img.shields.io/badge/Build-Vite-646CFF) ![Supabase](https://img.shields.io/badge/Database-Supabase-3ECF8E) ![Pages](https://img.shields.io/badge/Hosting-GitHub%20Pages-222222)

[Overview](#overview) · [Screenshots](#screenshots) · [Features](#features) · [Quick start](#quick-start) · [Deploy](#deploy)

</div>

## Overview

A single-page website where guests can see the inn, its rooms and location, and send a booking request.

> **Status:** online booking is not yet connected to the inn's front desk system. The site runs in demo mode with sample rooms, and demo requests are not saved.

## Screenshots

| <img src="docs/screenshots/home.png" alt="Home"><br>**Home** | <img src="docs/screenshots/rooms.png" alt="Rooms"><br>**Rooms** |
|:---:|:---:|
| <img src="docs/screenshots/booking.png" alt="Booking"><br>**Booking** | <img src="docs/screenshots/location.png" alt="Location"><br>**Location** |

## Features

| Section | What guests can do |
|---|---|
| Home | See the inn and current announcements |
| Rooms | Compare rooms, rates and capacity, then pick one |
| Breakfast and amenities | See what is included |
| Booking | Check the availability calendar and send a request |
| Location | View the map and nearby landmarks |

## Quick start

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

With no keys, the site runs in demo mode. To use a database, copy `.env.example` to `.env.local` and set `SUPABASE_URL` and `SUPABASE_ANON_KEY`. The table and column names are set in `src/config/siteConfig.js`. Read the warning in `supabase/rls_policies.sql` before running it, and never use a secret key.

## Edit content

Text, contacts, map, amenities and fees are in `src/config/siteConfig.js`. Colors and fonts are in `src/styles/variables.css`. Images are in `public/images/`.

## Deploy

Pushing to `main` publishes the site with GitHub Pages. Keys go in **Settings → Secrets and variables → Actions**.

## Before taking real bookings

- Replace the bracketed placeholders and the sample fee.
- Add a privacy notice (Philippine Data Privacy Act).
- No email or SMS is sent for new requests.
