# Docusaurus Blog

<!--INSERT YOUR BRIEF DESCRIPTION HERE -->

Dieses Projekt ist mein persönliches Lerntagebuch. Es ist eine statische Website, die mit [Docusaurus](https://docusaurus.io/) gebaut und automatisch über GitHub Actions auf GitHub Pages veröffentlicht wird. Hier dokumentiere ich meine IT-Projekte und alles, was ich im DevSecOps-Kurs der Developer Akademie lerne.

## TOC

<!--INSERT YOUR TABLE OF CONTENTS HERE -->

- [Quickstart](#quickstart)
- [Description](#description)
  - [Konfiguration über Umgebungsvariablen](#konfiguration-über-umgebungsvariablen)
  - [Automatisches Deployment](#automatisches-deployment)
  - [Blog aktivieren](#blog-aktivieren)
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

1. Repository klonen und Abhängigkeiten installieren:

   ```bash
   git clone https://github.com/Najipaul/my-own-dso-blog.git
   cd my-own-dso-blog
   npm install
   ```

2. Konfigurationsdatei aus der Vorlage anlegen und bei Bedarf anpassen:

   ```bash
   cp example.env .env
   ```

3. Lokalen Entwicklungsserver starten:

   ```bash
   npm start
   ```

4. Produktions-Build erstellen und testen:

   ```bash
   npm run build
   npm run serve
   ```

## Description

Die Seite basiert auf dem `dev-blog-template` der Developer Akademie. Ich habe das Template an meinen eigenen GitHub-Account angepasst und so konfiguriert, dass es ohne manuelle Schritte gebaut und veröffentlicht wird.

### Konfiguration über Umgebungsvariablen

Projektspezifische Werte stehen nicht fest im Code von `docusaurus.config.ts`, sondern werden mit [dotenv](https://www.npmjs.com/package/dotenv) aus einer `.env`-Datei gelesen. Die Datei `example.env` dient als Vorlage und wird auch in der Pipeline verwendet. Die echte `.env` ist über die `.gitignore` vom Repository ausgeschlossen.

| Variable            | Bedeutung                                                     |
| ------------------- | ------------------------------------------------------------- |
| `DEPLOYMENT_URL`    | Domain, unter der die Seite erreichbar ist                    |
| `BASE_URL`          | Pfad unterhalb der Domain, bei GitHub Pages `/<repo-name>/`   |
| `DEPLOYMENT_BRANCH` | Branch, von dem aus veröffentlicht wird                       |
| `GITHUB_ORG`        | GitHub-Benutzer bzw. Organisation                             |
| `GITHUB_PROJECT`    | Name des Repositorys                                          |
| `BLOG_ENABLED`      | Schaltet den Blog-Bereich ein (`true`) oder aus               |

### Automatisches Deployment

Das Deployment läuft vollständig über GitHub Actions:

1. Bei jedem Push auf einen Feature-Branch wird automatisch ein Pull Request nach `main` erstellt (`create-pr.yaml`).
2. Bei Pull Requests und Pushes auf `main` startet `main.yml` den wiederverwendbaren Workflow `deploy.yaml`.
3. `deploy.yaml` installiert die Abhängigkeiten, führt einen Typecheck aus, erzeugt die `.env` aus `example.env` und baut die Seite.
4. Nur auf dem Default-Branch `main` wird das Build-Ergebnis anschließend auf GitHub Pages veröffentlicht.

So wird jede Änderung schon im Pull Request gebaut und geprüft, bevor sie live geht.

### Blog aktivieren

Ob der Blog-Bereich unter `/blog` angezeigt wird, steuert die Variable `BLOG_ENABLED`. Ist sie auf `true` gesetzt, fügt die Konfiguration den Blog automatisch in die Navigationsleiste und in den Footer ein. Neue Beiträge werden als Markdown-Dateien im Ordner `blog/` angelegt.

## Further References

- [Docusaurus Dokumentation](https://docusaurus.io/docs)
- [Docusaurus: Deployment auf GitHub Pages](https://docusaurus.io/docs/deployment#deploying-to-github-pages)
- [GitHub Actions Dokumentation](https://docs.github.com/actions)
- [Template: dev-blog-template](https://github.com/Developer-Akademie-DevSecOpsKurs/dev-blog-template)
