# Golaka Productions — Next.js frontend preview

This frontend preview keeps the supplied `golaka-productions-studio-new.html` design unchanged. The Next.js home route displays that exact HTML file from `apps/web/public/golaka-productions-design.html` in a full-viewport iframe so its existing layout, styling, animations, and client-side interactions remain intact during this visual-preservation phase.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy the frontend preview to Render

1. Push this repository to GitHub.
2. In Render, choose **New +** → **Blueprint** and select this repository.
3. Render reads `render.yaml` and creates the frontend web service. No API or database environment variables are needed for this preview.
4. Open the service URL after the deployment finishes.

The service uses Render's free web-service plan, which may spin down when idle and take a short time to respond on the next visit. The API and MySQL database are not deployed or connected in this preview; they can be added in a later stage.

## Frontend design source

`apps/web/public/golaka-productions-design.html` is the exact uploaded HTML reference. Do not edit its design during this phase. The outer Next.js page only hosts it full-screen. The original HTML currently loads Tailwind and Google Fonts from their CDNs, so those external resources need an internet connection in the browser.

The API and database folders remain starter foundations; this deployment is for viewing the frontend design in Next.js, not a completed backend integration.
