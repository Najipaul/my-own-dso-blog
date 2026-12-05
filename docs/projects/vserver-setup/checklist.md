---
toc_max_heading_level: 4
sidebar_position: 2
tags:
  - project
  - checklist
sidebar_label: Checklist
description: An editable, copyable checklist with all tasks for the V-Server Setup project.
---

# V-Server Setup - Checklist

Please work through every item before you submit this project.
If you added anything beyond these requirements, mention it briefly so your mentor can review it when needed.

## 1. Repository

### Existing files

- [x] The repository contains a feature branch `add-project-v-server-setup` with the changes required to personalize and configure the project.
- [x] The repository contains several commits that you created while configuring the project.
  - [ ] Merge the feature branch into the main branch via a pull request once the project is approved.
- [x] A `README.md` file exists and is **extended** according to the criteria below.
- [x] The repository contains no further files unless they are explicitly named and described in the `README.md`.

### Tasks

- [x] Add your SSH public key to the `authorized_keys` of your user. You can use `ssh-copy-id` from the command line on your own computer.
  - [x] Generate the key pair you want to use for your server on your own computer, **not** on the server.
- [x] Disable password login on the server.
  - [x] Make sure that login with an SSH key works **before** you disable password login.
- [x] Install the NGINX web server.
- [x] Change the NGINX configuration so that an alternative HTML page is served as the entry point on port `8081`. You may need to restart NGINX for this.
- [x] Configure Git on your V-Server with your user name and email address. The user data should match the data on your computer and your GitHub account.
  - [x] To complete the Git and GitHub configuration, create an SSH key pair on your server and add its public key to GitHub. This lets you pull and work with repositories from your server.
- [ ] In addition to your GitHub repository, record and share a short Loom video (max. 5 minutes) in which you show your submission and present what you did. You do not have to mention every detail, but briefly explain and show all relevant steps.

### Security hints

- [x] Make sure that login with an SSH key works **before** you disable password login.

### Testing

Before you submit the project, make sure that you have tested the following:
- [x] You use your existing Docusaurus project.
- [ ] There is a feature branch and a pull request in YOUR Docusaurus repository.
- [x] The pull request contains the folder `docs/projects/vserver-setup/` with a `README.md`.
- [x] The pull request deletes the placeholder file `docs/projects/vserver-setup.md` from the template.
- [x] The `README.md` contains your technical documentation.
- [x] You can log in to the server with an SSH key.
- [x] You **cannot** log in with a combination of user name and password.
  - [x] The SSH option `-o PubKeyAuthentication=no` helps here, for example: `ssh -o PubKeyAuthentication=no user@<server-ip>`
- [x] Test your web server by entering the IP address of your V-Server in the address bar of your browser. You should see the NGINX welcome page.
  - [x] Validate the configuration with `nginx -t` before you apply it. The configuration is located at `/etc/nginx/nginx.conf`.
  - [x] If you use your own NGINX configuration file, test it in isolation with `nginx -t -c path/to/config`.
- [x] Verify that NGINX applies your new configuration and that your HTML page is shown in the browser at `http://<server-ip>:8081`.

## 2. Documentation

### Git repository with README

- [x] The documentation is written in English.
- [x] The repository contains no security-critical content such as passwords or SSH keys.
- [x] The README is written in Markdown and well structured.
- [x] The README contains a table of contents.
- [x] Each step is described in its own section or, if needed, in its own document. Multiple documents are linked to each other in a meaningful way.
