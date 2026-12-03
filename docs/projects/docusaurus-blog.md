# Docusaurus Blog

This project is my personal learning journal. It is a static website built with [Docusaurus](https://docusaurus.io/) and published automatically to GitHub Pages via GitHub Actions. Here I document my IT projects and everything I learn in the DevSecOps course of the Developer Akademie.

## TOC

- [Quickstart](#quickstart)
- [Description](#description)
  - [Configuration via environment variables](#configuration-via-environment-variables)
  - [Automated deployment](#automated-deployment)
  - [Enabling the blog](#enabling-the-blog)
- [Further References](#further-references)

import GithubLinkAdmonition from '@site/src/components/GithubLinkAdmonition';

<GithubLinkAdmonition
    link="https://github.com/Najipaul/my-own-dso-blog"
    title="Github Tip"
    type="tip"
>
Checkout this repository to see the code/implementation
</GithubLinkAdmonition>

## Quickstart

1. Clone the repository and install the dependencies:

   ```bash
   git clone https://github.com/Najipaul/my-own-dso-blog.git
   cd my-own-dso-blog
   npm install
   ```

2. Create the configuration file from the template and adjust it if needed:

   ```bash
   cp example.env .env
   ```

3. Start the local development server:

   ```bash
   npm start
   ```

4. Create and test a production build:

   ```bash
   npm run build
   npm run serve
   ```

## Description

The site is based on the `dev-blog-template` of the Developer Akademie. I adapted the template to my own GitHub account and configured it so that it is built and published without any manual steps.

### Configuration via environment variables

Project-specific values are not hard-coded in `docusaurus.config.ts`. Instead they are read from a `.env` file using [dotenv](https://www.npmjs.com/package/dotenv). The file `example.env` serves as a template and is also used in the pipeline. The real `.env` is excluded from the repository via `.gitignore`.

| Variable             | Meaning                                                        |
| -------------------- | -------------------------------------------------------------- |
| `DEPLOYMENT_URL`     | Domain under which the site is served                          |
| `BASE_URL`           | Path below the domain, for GitHub Pages `/<repo-name>/`        |
| `DEPLOYMENT_BRANCH`  | Branch the site is published from                              |
| `GITHUB_ORG`         | GitHub user or organization                                    |
| `GITHUB_PROJECT`     | Name of the repository                                         |
| `GIT_REPOSITORY_URL` | URL of the repository, used for GitHub and "edit this page" links |
| `BLOG_ENABLED`       | Enables the blog section (`true`), disabled by default (`false`) |

### Automated deployment

The deployment runs entirely on GitHub Actions:

1. Every push to a feature branch automatically creates a pull request to `main` (`create-pr.yaml`).
2. On pull requests and pushes to `main`, `main.yml` starts the reusable workflow `deploy.yaml`.
3. `deploy.yaml` installs the dependencies, runs a typecheck, creates the `.env` from `example.env` and builds the site.
4. Only on the default branch `main` is the build output then published to GitHub Pages.

This way every change is already built and checked in the pull request before it goes live.

### Enabling the blog

Whether the blog section under `/blog` is shown is controlled by the variable `BLOG_ENABLED`. It is disabled by default, as in the template. When it is set to `true`, the configuration automatically adds the blog to the navbar and the footer. New posts are created as Markdown files in the `blog/` folder.

## Further References

- [Docusaurus documentation](https://docusaurus.io/docs)
- [Docusaurus: Deploying to GitHub Pages](https://docusaurus.io/docs/deployment#deploying-to-github-pages)
- [GitHub Actions documentation](https://docs.github.com/actions)
- [Template: dev-blog-template](https://github.com/Developer-Akademie-DevSecOpsKurs/dev-blog-template)
