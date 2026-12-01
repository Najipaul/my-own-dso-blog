# My Developer Blog

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

## Repository Description

The software supports rapid local development, customizable theming, and automatic deployment to GitHub Pages.

## Table of Contents

- [My Developer Blog](#my-developer-blog)
  - [Repository Description](#repository-description)
  - [Table of Contents](#table-of-contents)
  - [Quickstart](#quickstart)
    - [Prerequisites](#prerequisites)
  - [Repository Structure](#repository-structure)
  - [Deployment](#deployment)
    - [Deploy to Github Pages](#deploy-to-github-pages)

## Quickstart

### Prerequisites

- [Node.js](https://nodejs.org/) (v24 or later recommended)

1. Installation

   ```
   $ npm install
   ```

2. Local Development

   ```
   $ npm start
   ```

   This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

3. Build

   ```
   $ npm run build
   ```

   This command generates static content into the `build` directory and can be served using any static contents hosting service.

4. Deployment

   The website is automatically deployed to GitHub Pages via GitHub Actions whenever a commit is pushed to the `main` branch. No manual deployment command is required.

   For detailed information about deploying this Docusaurus project, refer to the [Deployment](#deployment) section below.

## Repository Structure

The repository is organized as follows:

- `blog/`: Contains markdown files for blog posts. Blog-related metadata is automatically picked up by the Docusaurus configuration.
- `docs/`: Contains markdown files for documentation. These files are referenced in `sidebars.ts` to define the sidebar structure.
- `src/`: Contains custom React components, CSS, and JavaScript for additional functionality or theming.
- `static/`: Stores static assets (e.g., images, icons) served directly without processing.
- `sidebars.ts`: Configures the structure of sidebars in the documentation section.
- `docusaurus.config.ts`: Main configuration file for customizing and managing Docusaurus behavior.
- `build/`: Generated after running the `npm run build` command. Contains the static website files ready for deployment.

New content can be added as follows:

- Add new documentation files to the `docs/` folder.
- Add new blog posts to the `blog/` folder. No additional configuration is required.

## Deployment

### Deploy to Github Pages

Deployment is fully automated using GitHub Actions:

1. A push or pull request targeting `main` triggers the workflow `.github/workflows/main.yml`.
2. It calls the reusable workflow `.github/workflows/deploy.yaml`, which installs dependencies, runs the typecheck, creates the `.env` file from `example.env` and builds the website.
3. Only on the `main` branch, the build output is uploaded and deployed to GitHub Pages. Pull requests are built but not deployed.

Configuration values (e.g. `DEPLOYMENT_URL`, `BASE_URL`) are read from `example.env` during the build.

> **Note:** In the repository settings under *Settings → Pages*, the source must be set to **GitHub Actions**.
