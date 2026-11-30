# TIME WITH KP — Official Website

**Feel the Music. Live the Emotion.**

Official brand and music discovery website for **TIME WITH KP**, an independent music brand led by **Kaykobad Prodhan**.

- **Website:** [www.timewithkp.com](https://www.timewithkp.com)
- **YouTube:** [youtube.com/@timewithkp](https://youtube.com/@timewithkp)
- **Email:** timewithkp@gmail.com

## Overview

Built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, this lightweight single-page website introduces TIME WITH KP and connects listeners directly to official streaming and social platforms.

## Managing Platform Links

All official streaming and social platform URLs are centralized in:

```txt
src/config/platforms.ts
```

Update URLs or descriptions in that file without modifying layout components.

## Development & Build

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle
npm run build
```

## Deployment (Vercel)

`vercel.json` is preconfigured for Vite (`npm run build` -> `dist`). Import this repository in [Vercel](https://vercel.com/new) and deploy with default settings.
