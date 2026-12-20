# KRAFIT SPORTS — Website Source

A responsive React + TypeScript + Vite + Tailwind CSS website for Krafit Sports.

## Run locally
1. Install Node.js 18+.
2. Open this folder in a terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Production build
Run `npm run build`. The deployable static site is generated in `dist/`.

## GitHub Pages
1. Push this project to a GitHub repository.
2. In the repository, open **Settings → Pages** and select **GitHub Actions**.
3. Add a workflow that runs `npm ci`, `npm run build`, and uploads `dist/` using the official GitHub Pages actions.
4. If publishing at `https://USERNAME.github.io/REPOSITORY/`, update `base` in `vite.config.ts` to `"/REPOSITORY/"` before building. For a custom domain or username.github.io repository, `base: "./"` is suitable.

## Contact form behaviour
There is no backend or email address configured. The enquiry form validates required fields and opens WhatsApp with the visitor's submitted details prefilled. The visitor must press Send in WhatsApp. The website does not store submissions and does not show a fake success state.

## Brand details
- WhatsApp: +92 317 7329450
- Instagram: https://www.instagram.com/krafit_sports/
- No email or business address has been invented.

## Images
The design uses distinct Unsplash-hosted image URLs as visual placeholders/inspiration. Replace them with Krafit Sports' own approved product and lifestyle photography before launch. External image availability and licensing should be checked for the intended commercial use.

## Automated GitHub Pages deployment
The `.github/workflows/deploy.yml` workflow builds the Vite app and deploys `dist/` to GitHub Pages whenever you push to `main`. In Settings → Pages, set Source to **GitHub Actions**.
