# CloudEdge: Interactive Product Page

A responsive product page that explains a cloud infrastructure platform through interaction: visitors configure a virtual machine and watch it come up, instead of reading a feature list.

**[View the live page](https://cloud-edge-interactive-page.vercel.app)**

![CloudEdge landing page](docs/preview.png)

## Design highlights

- An interactive "create a VM" demo as the main story
- A product showcase with real interface screens: dashboard, security hub, backup, firewall and scheduled tasks
- Light and dark themes
- Sign-in and sign-up screens as their own routes

The console itself is not part of this repository. Its route shows a placeholder.

## Built with

React, TypeScript, Vite, Tailwind CSS, Framer Motion and React Router.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` type-checks the project and creates a production build.

## Structure

```
src/
  landing/   landing page sections, demo and data
  auth/      sign-in and sign-up screens
  routes/    console placeholder
  lib/       routes and theme
```

Designed and built by [Renad Eid](https://github.com/renadeid).
