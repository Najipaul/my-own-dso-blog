---
sidebar_position: 1
sidebar_label: V-Server Setup
description: How I configured my first cloud server with SSH key login, NGINX and Git.
tags:
  - project
  - linux
  - ssh
  - nginx
  - git
---

# V-Server Setup

This document describes how I set up and secured my first V-Server (Ubuntu 24.04) in the Developer Akademie DevSecOps course: SSH key login only, a custom NGINX page on port `8081` and a GitHub connection via the server's own SSH key. A reviewer can follow these steps to recreate the server.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Quickstart](#quickstart)
- [Usage](#usage)
  - [1. Create an SSH Key Pair Locally](#1-create-an-ssh-key-pair-locally)
  - [2. Copy the Public Key to the Server](#2-copy-the-public-key-to-the-server)
  - [3. Disable Password Login](#3-disable-password-login)
  - [4. Install NGINX](#4-install-nginx)
  - [5. Serve a Custom Page on Port 8081](#5-serve-a-custom-page-on-port-8081)
  - [6. Configure Git](#6-configure-git)
  - [7. Connect the Server to GitHub](#7-connect-the-server-to-github)
- [Testing](#testing)
- [Security Notes](#security-notes)
- [Checklist](#checklist)

## Prerequisites

- A V-Server with Ubuntu and the login data provided by the Developer Akademie
- A local terminal with an OpenSSH client (PowerShell, Git Bash or VS Code)
- A GitHub account

Placeholders used below: `<user>` = user on the server, `<server-ip>` = IP address of the server, `<key>` = path to the local private key.

## Quickstart

```bash
ssh -i <key> <user>@<server-ip>
```

Optional: add a host entry to `~/.ssh/config` so that `ssh my-vserver` is enough:

```text
Host my-vserver
    HostName <server-ip>
    User <user>
    IdentityFile <key>
    IdentitiesOnly yes
```

## Usage

### 1. Create an SSH Key Pair Locally

Generate the key pair on the local machine, **not** on the server. The private key never leaves the local machine.

```bash
ssh-keygen -t ed25519 -f <key>
```

### 2. Copy the Public Key to the Server

```bash
ssh-copy-id -i <key>.pub <user>@<server-ip>
```

In PowerShell, where `ssh-copy-id` is not available:

```powershell
type <key>.pub | ssh <user>@<server-ip> "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
```

Then log in once with `ssh -i <key> <user>@<server-ip>` to make sure the key works.

### 3. Disable Password Login

> **Important:** Only continue if the key login from step 2 works, otherwise you lock yourself out.

In `/etc/ssh/sshd_config` (server config, not `ssh_config`), remove the `#` and set:

```text
PasswordAuthentication no
```

Restart the SSH service to load the new configuration:

```bash
sudo systemctl restart ssh.service
```

### 4. Install NGINX

```bash
sudo apt update
sudo apt install nginx -y
systemctl status nginx.service
```

`http://<server-ip>` now shows the NGINX welcome page.

### 5. Serve a Custom Page on Port 8081

Create the HTML page in `/var/www/alternatives/alternate-index.html` and the server block `/etc/nginx/sites-enabled/alternatives`:

```nginx
server {
    listen 8081;
    listen [::]:8081;

    root /var/www/alternatives;
    index alternate-index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

Validate the configuration, then reload NGINX:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

### 6. Configure Git

Name and email must match the local machine and the GitHub account:

```bash
git config --global user.name "<name>"
git config --global user.email "<email>"
```

### 7. Connect the Server to GitHub

Create a separate key pair **on the server** and print the public key:

```bash
ssh-keygen -t ed25519 -C "<email>"
cat ~/.ssh/id_ed25519.pub
```

Add it in GitHub under **Settings → SSH and GPG keys → New SSH key** (type: Authentication Key). Then test the connection and clone this repository:

```bash
ssh -T git@github.com
git clone git@github.com:Najipaul/my-own-dso-blog.git
```

## Testing

| Test | Command | Expected result |
| --- | --- | --- |
| Key login works | `ssh -i <key> <user>@<server-ip>` | Shell without password prompt |
| Password login is blocked | `ssh -o PubkeyAuthentication=no <user>@<server-ip>` | `Permission denied (publickey)` |
| NGINX config is valid | `sudo nginx -t` | `test is successful` |
| Default page | open `http://<server-ip>` | NGINX welcome page |
| Custom page | `curl -I http://<server-ip>:8081` | `HTTP/1.1 200 OK` |
| Unknown file | open `http://<server-ip>:8081/nonexistent.html` | `404 Not Found` |
| Git user is set | `git config --global --list` | Name and email as on GitHub |
| GitHub connection | `ssh -T git@github.com` | `You've successfully authenticated` |

## Security Notes

- Login is only possible with an SSH key, password authentication is disabled.
- Private keys stay on the machine where they were created and are never committed.
- This repository contains no passwords, keys, IP addresses or other personal data.

## Checklist

See [checklist.md](./checklist.md).
