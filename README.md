# IBM Cloud Work-Flow Station

An interactive, **dependency-free** web app built for my IBM Cloud internship workflow — combining my Learning Journal (Watson AI, Cloudant NoSQL, and Node.js + Docker deployment to Docker Hub and IBM Cloud Container Registry), a Cloudant Document Explorer, a Watson Voice Lab, and a built-in Self-Check suite.

![HTML5](https://img.shields.io/badge/HTML5-CSS3-17447c?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20(no%20dependencies)-16794c?style=flat-square)
![IBM Cloud](https://img.shields.io/badge/IBM%20Cloud-Watson%20%7C%20Cloudant%20%7C%20ICR-0f62fe?style=flat-square)
![Docker](https://img.shields.io/badge/Docker-Docker%20Hub%20%26%20ICR-2496ed?style=flat-square)

- **Live demo (GitHub Pages):** https://harishtiwari2005-sudo.github.io/work-flow-station/
- **Author:** Harish Tiwari — B.Tech (Computer Science & Engineering), Prayagraj
- **Internship:** IBM Cloud (region: **Sydney, `au-syd`**)
- **Docker Hub repository:** [`123harish/harish123`](https://hub.docker.com/r/123harish/harish123) (public, tag `latest`)
- **IBM Cloud Container Registry image:** `au.icr.io/harishtiwari1/cloudprac:latest` (namespace `harishtiwari1`, Sydney)
- **Companion learning journal repo:** [`harish-cloud-computing`](https://github.com/harishtiwari2005-sudo/harish-cloud-computing)

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features (5 Modules)](#features-5-modules)
- [Application Screenshots](#application-screenshots)
- [How to Run (No Install Needed)](#how-to-run-no-install-needed)
- [Project Structure and Code Walkthrough](#project-structure-and-code-walkthrough)
- [Sample Cloudant Document](#sample-cloudant-document)
- [Connecting Live IBM Cloud Services (Optional)](#connecting-live-ibm-cloud-services-optional)
- [Built-in Self-Check (10 Automated Checks)](#built-in-self-check-10-automated-checks)
- [Day 3 Complete Process: Node.js, Docker, Docker Hub and IBM Cloud](#day-3-complete-process-nodejs-docker-docker-hub-and-ibm-cloud)
  - [Results summary](#results-summary)
  - [Docker project files (included in this repo)](#docker-project-files-included-in-this-repo)
  - [Step 1: Build and test the Node.js app locally](#step-1-build-and-test-the-nodejs-app-locally)
  - [Step 2: Build the Docker image and run a container](#step-2-build-the-docker-image-and-run-a-container)
  - [Step 3: Push the image to Docker Hub](#step-3-push-the-image-to-docker-hub)
  - [Step 4: IBM Cloud login, plugin and namespace harishtiwari1](#step-4-ibm-cloud-login-plugin-and-namespace-harishtiwari1)
  - [Step 5: Push to IBM Cloud Container Registry and verify](#step-5-push-to-ibm-cloud-container-registry-and-verify)
  - [Image vs Container — what gets pushed](#image-vs-container--what-gets-pushed)
  - [Docker and IBM Cloud CLI command reference](#docker-and-ibm-cloud-cli-command-reference)
  - [Errors I faced and how I fixed them](#errors-i-faced-and-how-i-fixed-them)
- [Git and GitHub Pages Deployment Process](#git-and-github-pages-deployment-process)
- [Security Notes](#security-notes)
- [Author](#author)

---

## Project Overview

Work-Flow Station is a single-page application (SPA) made with plain **HTML, CSS, and JavaScript**. There is **no framework, no npm build step, and no backend server required** — everything runs directly in the browser.

- **Offline-first:** It works completely offline using built-in demo data and saves edited documents in the browser's `localStorage`.
- **Optional live mode:** You can optionally enter your own IBM Cloudant or Watson Text to Speech **URL + API key at runtime** to call the real IBM Cloud REST APIs. Those credentials stay **only in browser memory** and are never saved to disk or committed to git.
- **Complete internship record:** It documents Day 1 (Watson Speech to Text / Text to Speech), Day 2 (IBM Cloudant), and Day 3 (Node.js + Docker image push to Docker Hub and IBM Cloud Container Registry) with commands and real screenshots.

## Features (5 Modules)

| Tab | What it does |
| --- | --- |
| **Overview** | Internship stats cards (Internship Days, IBM Cloud Services, Database `harish_2004`, Region `au-syd`), what the station does, key takeaways, and security notes. |
| **Learning Journal** | Day 1 (Watson STT / TTS), Day 2 (Cloudant), and Day 3 (Node.js + Docker + Docker Hub + IBM Cloud Container Registry) with step lists, service badges, resource links, copyable command cards, and the 9 Day 3 process screenshots inside the app. |
| **Cloudant Explorer** | Works offline on the `harish_2004` sample document: **view, search, add, edit, delete, reset demo, and export JSON**. Also supports loading live documents from your own Cloudant database (read-only `GET` from browser). |
| **Watson Voice Lab** | Instant text-to-speech using the browser's built-in `speechSynthesis` (no credentials needed), or live speech from **IBM Watson Text to Speech API** using your own URL + API key (`en-US_MichaelV3Voice`). Includes a Stop button. |
| **Self-Check** | Runs **10 automated checks** in the browser covering data loading, journal/screenshot configuration, JSON validity, `_id`/`_rev`, required fields, DOM rendering, search filtering, empty state, and state restoration. |

---

## Application Screenshots

All screenshots below were captured from the actual running app.

### 1. Overview dashboard (stats, takeaways, security notes)

![Overview dashboard](screenshots/app/01-overview.png)

### 2. Learning Journal — Day 1 (Watson Speech to Text and Text to Speech)

![Learning Journal Day 1](screenshots/app/02-learning-journal.png)

### 3. Learning Journal — Day 3 (Node.js, Docker, Docker Hub and IBM Cloud)

Day 3 inside the app includes the 9 ordered steps, 6 copyable command cards, links to Docker Hub and the companion repo, and all 9 process screenshots in a clickable gallery (click any image to open it full size).

![Learning Journal Day 3](screenshots/app/03-learning-journal-day3.png)

### 4. Cloudant Document Explorer (demo data + CRUD + live connect)

![Cloudant Document Explorer](screenshots/app/04-cloudant-explorer.png)

### 5. Watson Voice Lab (browser TTS and live Watson API)

![Watson Voice Lab](screenshots/app/05-watson-voice-lab.png)

### 6. Self-Check passing (10/10 checks passed)

![Self-Check 10 out of 10 passed](screenshots/app/06-self-check-passed.png)

---

## How to Run (No Install Needed)

### Option 1 — Open directly (simplest)

1. Download or clone this repository:
   ```bash
   git clone https://github.com/harishtiwari2005-sudo/work-flow-station.git
   cd work-flow-station
   ```
2. Double-click **`index.html`** in any modern browser (Chrome, Edge, Firefox). Everything works offline in demo mode.

### Option 2 — Local web server (recommended for live API calls)

From the project folder in PowerShell:

```powershell
npx serve .
```

Or with Python (if installed):

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` (or the port `serve` prints).

### Option 3 — GitHub Pages (already live)

This repo is deployed with GitHub Pages (**Deploy from a branch** → `main` / `/ (root)`):

**https://harishtiwari2005-sudo.github.io/work-flow-station/**

---

## Project Structure and Code Walkthrough

```text
work-flow-station/
|-- index.html                     # Single-page UI: hero, sticky nav tabs, 5 section views, forms
|-- styles.css                     # Styling, CSS variables, responsive grids, cards, badges, status colors
|-- app.js                         # App logic (IIFE): tabs, journal render, CRUD, live API calls, self-checks
|-- data.js                        # Static data (window.WORKFLOW_DATA): profile, stats, journal Day 1-3, sample doc
|-- data/
|   `-- sample-document.json       # Standalone copy of the harish_2004 sample JSON document
|-- docker-node-app/               # Day 3 Node.js + Express app and Dockerfile used for registry pushes
|   |-- app.js
|   |-- Dockerfile
|   |-- package.json
|   |-- package-lock.json
|   `-- .dockerignore
|-- screenshots/
|   |-- app/                       # 6 real UI screenshots of this web app
|   `-- process/                   # 9 process screenshots (VS Code, Docker Hub, IBM Cloud console & terminal)
|-- .gitignore                     # Ignores .env, keys, logs, node_modules
`-- README.md                      # This file
```

### How each file works

| File | Responsibility |
| --- | --- |
| `index.html` | Declares `<button class="tab" data-tab="...">` buttons and matching `<section id="..." class="view">` containers. Loads `styles.css`, then `data.js`, then `app.js` at the end of `<body>`. |
| `styles.css` | Uses CSS custom properties (`--blue`, `--blue-dark`, `--ok`, `--err`, etc.). `.view { display: none; }` and `.view.active { display: block; }` handle tab switching. Grids (`.stats`, `.form-grid`, `.shot-grid`) use `auto-fit` / `minmax` to stay responsive on mobile and desktop. |
| `data.js` | Sets `window.WORKFLOW_DATA` with `profile`, `stats` (4 cards), `journal` (3 day entries; each can have `services`, `links`, `steps`, `commands`, `images`), `sampleDocument`, `takeaways`, and `securityNotes`. Contains **no API keys**. |
| `app.js` | Runs inside an **IIFE** `(function () { "use strict"; ... })()` so internal variables do not pollute the global scope. Reads `window.WORKFLOW_DATA` and renders into the DOM on page load. |

### Key JavaScript logic in `app.js`

- **Storage & fields:**
  - `STORAGE_KEY = "workflow_station_docs_v1"` — the `localStorage` key for offline documents.
  - `DOC_FIELDS = ["id", "name", "department", "email", "subject", "location", "lecture_response", "lab_response"]` — the 8 editable fields in the form.
- **Security helper (`escapeHtml`):** Every value inserted into `innerHTML` (document names, JSON previews, command text, captions, URLs) passes through `escapeHtml()`, which escapes `& < > " '`. This prevents **XSS (script injection)** even if a Cloudant document contains `<script>` tags.
- **Cloning helper (`clone`):** Uses `JSON.parse(JSON.stringify(obj))` so editing or testing on `docs` never mutates the original `DATA.sampleDocument` reference.
- **Tab switching (`showTab`):** Toggles `.active` on the matching section and tab button and scrolls back to the top.
- **Journal rendering (`renderJournal`):**
  - Builds each day card (`#day-day-1`, `#day-day-2`, `#day-day-3`).
  - Renders service badges, `https://`-only external links (`rel="noopener noreferrer"`), numbered steps, and command cards with **Copy command** buttons (`navigator.clipboard.writeText` with a fallback message).
  - Renders `entry.images` into a `.shot-grid` gallery (`<figure>` + `<a>` to full-size image + `<figcaption>`), with `loading="lazy"`.
- **Local document CRUD:**
  - `loadDocs()` reads `localStorage`; if empty, invalid, or unavailable (e.g., private mode restrictions), it falls back to `[clone(DATA.sampleDocument)]` inside a `try/catch`.
  - **Add:** validates `id` and `name` are non-empty (shows `"id and name are required."` otherwise), generates `_id = doc.id + "-" + Date.now().toString(16)` and `_rev = "1-local"`, and adds to the top of the list.
  - **Edit:** fills the form (`startEdit`), keeps existing `_id` and `_rev`, updates `docs[idx]`, and offers **Cancel edit**.
  - **Delete:** removes by index, saves to `localStorage`, and refreshes the list.
  - **Search:** filters documents by a case-insensitive substring match over `JSON.stringify(doc)`.
  - **Reset demo:** restores the single sample document.
  - **Export JSON:** creates a `Blob` of `JSON.stringify(docs, null, 2)` and downloads it as `harish_2004.json` using a temporary `<a download>` link.

---

## Sample Cloudant Document

This is the real document structure I stored in my IBM Cloudant database `harish_2004` (also in [`data/sample-document.json`](data/sample-document.json)):

```json
{
  "_id": "1f1b6539702cf26e90fd8adf0bdce197",
  "_rev": "2-bfd5d9f4f5eadbb55545279fa127062d",
  "id": "harish001",
  "name": "Harish_Tiwari",
  "department": "b_tech_cse",
  "email": "harishtiwari2005@gmail.com",
  "subject": "dbms",
  "location": "prayagraj",
  "lecture_response": "good",
  "lab_response": "Excellent"
}
```

| Field | Meaning |
| --- | --- |
| `_id`, `_rev` | Added automatically by Cloudant: unique document ID and revision number (`_rev` changes on every update). |
| `id`, `name` | Custom profile ID and name (required by the app's form validation). |
| `department`, `subject` | Academic details (B.Tech CSE, DBMS). |
| `email`, `location` | Contact email and city (Prayagraj). |
| `lecture_response`, `lab_response` | Feedback fields (`good`, `Excellent`) showing flexible schema-less JSON fields. |

---

## Connecting Live IBM Cloud Services (Optional)

### Live Cloudant (read from browser)

In **Cloudant Explorer → Connect to live IBM Cloudant**:

1. Enter your Cloudant instance URL (e.g., `https://xxxx.cloudantnosqldb.appdomain.cloud`) and your IAM API key.
2. Database name defaults to `harish_2004`.
3. Click **Load live documents**.

The app sends:

```http
GET <CLOUDANT_URL>/<DB>/_all_docs?include_docs=true
Authorization: Basic base64("apikey:" + API_KEY)
```

Equivalent `curl`:

```bash
curl -X GET -u "apikey:{API_KEY}" \
  "{CLOUDANT_URL}/harish_2004/_all_docs?include_docs=true"
```

It maps `response.rows` to `row.doc` and displays them in the explorer. If the browser blocks cross-origin requests (**CORS**) or credentials are wrong, a clear red error message appears and demo data stays safe.

### Watson Text to Speech (live audio)

In **Watson Voice Lab → Use live Watson Text to Speech**:

1. Enter your Watson Text to Speech service URL and API key.
2. Click **Speak (Watson API)**. The app sends a `POST` to `/v1/synthesize?voice=en-US_MichaelV3Voice` with JSON `{"text": "..."}` and `Accept: audio/wav`, converts the returned `blob` to an object URL, and plays it with `new Audio(...)`.

```bash
curl -X POST -u "apikey:{API_KEY}" \
  --header "Content-Type: application/json" \
  --header "Accept: audio/wav" \
  --data '{"text":"hello world"}' \
  --output hello_world.wav \
  "{SERVICE_URL}/v1/synthesize?voice=en-US_MichaelV3Voice"
```

### Watson Speech to Text (Day 1 reference)

```bash
curl -X POST -u "apikey:{API_KEY}" \
  --header "Content-Type: audio/flac" \
  --data-binary "@audio-file.flac" \
  "{SERVICE_URL}/v1/recognize"
```

> **Note on `curl` in Windows PowerShell:** In Windows PowerShell, `curl` is an alias for `Invoke-WebRequest`. Use `curl.exe` if you paste these `curl` commands into PowerShell, or run them in Git Bash / Linux / macOS terminal.

---

## Built-in Self-Check (10 Automated Checks)

Click **Self-Check → Run checks** in the app. All **10** checks run against the in-memory state and restore the original document list afterwards (your saved `localStorage` is not overwritten by the test).

1. Data loaded with 3 journal days
2. Database name is `harish_2004`
3. Sample document parses as valid JSON
4. Cloudant `_id` and `_rev` present
5. Required profile fields present (all 8 `DOC_FIELDS`)
6. Day 3 uses local screenshot paths (9 images under `screenshots/process/`)
7. Document list renders with 1 document
8. Search filter works (`dbms` matches)
9. Search returns empty state (`no-match-xyz` gives count `0`)
10. State restored after checks

Expected result: **10/10 checks passed** (verified with headless Edge and shown in the Self-Check screenshot above).

---

## Day 3 Complete Process: Node.js, Docker, Docker Hub and IBM Cloud

On Day 3 I containerized a Node.js + Express app with Docker, pushed the **image** to **Docker Hub**, created an IBM Cloud Container Registry **namespace** (`harishtiwari1`), and pushed the **same image** to **IBM Cloud Container Registry** in Sydney.

### Results summary

| Item | Value |
| --- | --- |
| Local project folder | `C:\Users\Haris\OneDrive\Desktop\Docprac` |
| Application | Node.js + Express, listens on port `7000`, returns `Hello docker` on `/` |
| Local image name | `harishtiwari:latest` |
| Docker Hub repository | [`123harish/harish123`](https://hub.docker.com/r/123harish/harish123) (`latest`, `linux/amd64`, compressed size `382 MB`) |
| IBM Cloud registry host | `au.icr.io` (Sydney / `au-syd` public endpoint) |
| IBM Cloud namespace | `harishtiwari1` (Location: Sydney, Resource group: Default, Retention: Retain all images) |
| IBM Cloud image path | `au.icr.io/harishtiwari1/cloudprac:latest` |
| Image ID / index digest | `0dd01e3c1ad8` (`sha256:0dd01e3c1ad8d848533d7f8856074bd32366aec2e306a4d8cd8a641f2e82db63`) |
| Linux manifest digest (Docker Hub Tags page) | `4524c55a4687` (`sha256:4524c55a4687...`) |

### Docker project files (included in this repo)

Full files are in [`docker-node-app/`](docker-node-app):

`docker-node-app/app.js`:

```javascript
const express = require('express');
const app = express();
app.get("/", (req, res) => {
  res.send("Hello docker");
});
app.listen(7000, () => {
  console.log("hi");
});
```

`docker-node-app/Dockerfile`:

```dockerfile
FROM node:20
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 7000
CMD ["node", "app.js"]
```

What each Dockerfile instruction does:

| Instruction | Purpose |
| --- | --- |
| `FROM node:20` | Uses the official Node.js 20 Linux image as the base layer |
| `WORKDIR /app` | Creates and switches into `/app` inside the container |
| `COPY package*.json ./` | Copies `package.json` and `package-lock.json` first so Docker caches the dependency layer |
| `RUN npm install` | Installs `express` inside the image during the build |
| `COPY . .` | Copies the rest of the project (`app.js`, etc.) into `/app` |
| `EXPOSE 7000` | Documents that the app listens on container port `7000` |
| `CMD ["node", "app.js"]` | Starts `node app.js` in the foreground when a container runs |

A `.dockerignore` file (`node_modules`, `npm-debug.log`, `.git`, `.env`, `.env.*`) keeps local dependencies and secret env files out of the build context and image layers.

### Step 1: Build and test the Node.js app locally

In VS Code I opened `Docprac` and installed Express with npm (`added 65 packages in 27s`):

```powershell
cd C:\Users\Haris\OneDrive\Desktop\Docprac
npm install express
node app.js
# Open http://localhost:7000 -> "Hello docker" (press Ctrl+C to stop)
```

**Screenshot 1 — VS Code with `app.js` and `npm install` output:**

![Node.js code and npm install in VS Code](screenshots/process/01-nodejs-npm-install-vscode.png)

### Step 2: Build the Docker image and run a container

```powershell
docker build -t harishtiwari:latest .
docker images
docker run -d --name my-node-container -p 7000:7000 harishtiwari:latest
docker ps
curl.exe http://localhost:7000
docker logs my-node-container
```

Flags explained:

| Flag | Meaning |
| --- | --- |
| `-t harishtiwari:latest` | Name and tag given to the image during `docker build` |
| `.` | Build context: current directory (uses `./Dockerfile`) |
| `-d` | Runs the container detached (in the background) |
| `--name my-node-container` | Human-readable container name |
| `-p 7000:7000` | Maps **host port 7000 → container port 7000** so the browser can reach it |

**Screenshot 2 — Docker Desktop containers view (`eager_gates`, `kind_albattani`, and `minikube`):**

![Docker Desktop containers and terminal](screenshots/process/02-docker-desktop-containers-minikube.png)

### Step 3: Push the image to Docker Hub

Before pushing, create an empty public repository on [Docker Hub](https://hub.docker.com/repositories) — mine is **`123harish/harish123`**.

```powershell
docker login
docker tag harishtiwari:latest 123harish/harish123:latest
docker push 123harish/harish123:latest
docker pull 123harish/harish123:latest
```

Tag syntax: `docker tag <LOCAL_SOURCE_IMAGE:TAG> <DOCKERHUB_USERNAME>/<REPO>:<TAG>` — **local source comes first**.

**Screenshot 3a — Terminal: `docker tag` and `docker push` to `123harish/harish123` (digest `sha256:0dd01e3c1ad8...`):**

![Docker Hub tag push and pull in terminal](screenshots/process/03-docker-hub-tag-push-pull-terminal.png)

**Screenshot 3b — Docker Hub website Tags page confirming `123harish/harish123:latest` is live (`linux/amd64`, compressed size `382 MB`, digest `4524c55a4687`):**

![Docker Hub Tags page showing latest tag live](screenshots/process/04-docker-hub-tags-latest-live.png)

### Step 4: IBM Cloud login, plugin and namespace `harishtiwari1`

```powershell
# Log in to IBM Cloud and choose account + region (Sydney / au-syd)
ibmcloud login

# Install the Container Registry CLI plugin
ibmcloud plugin install container-registry -r "IBM Cloud"

# Create the namespace via CLI (or use the console UI below)
ibmcloud cr namespace-add harishtiwari1
ibmcloud cr namespace-list
```

Console UI alternative to create the namespace:

1. Open [IBM Cloud console](https://cloud.ibm.com) → **Containers → Container Registry → Namespaces**.
2. Click **Create namespace**.
3. Choose **Location: Sydney**, enter **`harishtiwari1`**, Resource group **Default**, Retention policy **Retain all images**, then click **Create**.

**Screenshot 4 — `ibmcloud login` and `ibmcloud plugin install container-registry`:**

![IBM Cloud login and container-registry plugin](screenshots/process/05-ibmcloud-login-cr-plugin.png)

**Screenshot 5 — Namespace `harishtiwari1` created in IBM Cloud console (Location: Sydney):**

![Namespace harishtiwari1 created](screenshots/process/06-namespace-harishtiwari1-created.png)

### Step 5: Push to IBM Cloud Container Registry and verify

IBM Cloud Container Registry requires its own Docker login (`ibmcloud cr login`). Without this step, `docker push` fails with `Authorization required`.

```powershell
# Log Docker into IBM Cloud Container Registry (prints: Logged in to 'au.icr.io')
ibmcloud cr login
ibmcloud cr region

# Tag with <registry-host>/<namespace>/<repository>:<tag>
docker tag harishtiwari:latest au.icr.io/harishtiwari1/cloudprac:latest

# Push the image
docker push au.icr.io/harishtiwari1/cloudprac:latest

# Verify from CLI
ibmcloud cr image-list
ibmcloud cr image-digests
```

Expected verification from `ibmcloud cr image-list`:

```text
Repository                          Tag      Digest         Namespace
au.icr.io/harishtiwari1/cloudprac   latest   0dd01e3c1ad8   harishtiwari1
```

**Screenshot 6a — `ibmcloud cr login` (`Logged in to 'au.icr.io'`) and successful `docker push`:**

![ibmcloud cr login and docker push success](screenshots/process/07-cr-login-push-success-terminal.png)

**Screenshot 6b — Namespace `harishtiwari1` after upload: Repository count `1`, Image count `3`:**

![Namespace image count updated](screenshots/process/08-namespace-images-updated.png)

**Screenshot 7 — IBM Cloud Container Registry console showing `au.icr.io/harishtiwari1/cloudprac` inside namespace `harishtiwari1` (Sydney, Default resource group, Repository count 1, Image count 3):**

![IBM Cloud Container Registry namespace verified](screenshots/process/09-ibm-registry-console-verified.png)

> **Why does Image count show `3` for 1 repository?** Modern Docker pushes an **OCI Image Index** (top-level manifest list) plus architecture/platform manifests. IBM Cloud Container Registry counts those manifest objects in "Image count", while **Repository count** stays `1` (`cloudprac`). The image digest `0dd01e3c1ad8...` matches local and Docker Hub.

### Image vs Container — what gets pushed

| Concept | What it is | Stored in a registry? |
| --- | --- | --- |
| **Image** | A packaged, read-only template containing base OS, Node.js runtime, dependencies, and app code | **Yes** — `docker push` uploads an **image** to Docker Hub or IBM Cloud Container Registry |
| **Container** | A running (or stopped) instance of an image on a machine | **No** — containers are **not** pushed to registries |

- `docker tag` only creates a new name pointing to the **same local image ID** (`0dd01e3c1ad8`); it does not copy 1.59 GB of data on disk.
- `docker push` uploads image **layers** and manifests. Re-pushing unchanged layers is skipped by the registry.
- Anyone can run my public Docker Hub image:

```powershell
docker pull 123harish/harish123:latest
docker run -d --name harish-demo -p 7000:7000 123harish/harish123:latest
curl.exe http://localhost:7000
```

### Docker and IBM Cloud CLI command reference

| Command | What it does |
| --- | --- |
| `docker build -t harishtiwari:latest .` | Builds an image from the `Dockerfile` in the current directory |
| `docker images` | Lists local images |
| `docker run -d -p 7000:7000 --name app1 harishtiwari:latest` | Starts a container in the background with port mapping |
| `docker ps` / `docker ps -a` | Lists running containers / all containers including exited ones |
| `docker logs -f <name>` | Streams container logs live |
| `docker exec -it <name> sh` | Opens an interactive shell inside a running container |
| `docker stop <name>` / `docker start <name>` | Stops / starts a container |
| `docker rm -f <name>` | Force-removes a container (even if running) |
| `docker rmi <image:tag>` | Removes a local image |
| `docker tag <src>:<tag> <dest>:<tag>` | Adds a new tag/alias to an existing local image |
| `docker login` | Logs in to Docker Hub |
| `docker push <user>/<repo>:<tag>` | Uploads image layers and tags to Docker Hub |
| `ibmcloud plugin install container-registry -r "IBM Cloud"` | Installs the `ibmcloud cr` plugin |
| `ibmcloud cr login` | Logs Docker in to IBM Cloud Container Registry (`au.icr.io`) |
| `ibmcloud cr namespace-add <name>` | Creates a namespace in the target region |
| `ibmcloud cr namespace-list` | Lists namespaces in your IBM Cloud account |
| `ibmcloud cr image-list` | Lists tagged images in IBM Cloud Container Registry |
| `ibmcloud cr image-digests` | Lists image digests and tags for verification |

### Errors I faced and how I fixed them

| Error I saw | Cause | Fix |
| --- | --- | --- |
| `docker tag 123harish/harish123 harishtiwari:latest` → `Error response from daemon: No such image: 123harish/harish123:latest` | Reversed `docker tag` arguments — the first argument must be an **existing local image** | Run `docker tag harishtiwari:latest 123harish/harish123:latest` (local first, destination second) |
| `docker push au.icr.io/harishtiwari1/cloudprac:latest` → `error from registry: Authorization required` | Docker was not authenticated with IBM Cloud Container Registry | Run `ibmcloud login` and then `ibmcloud cr login` before `docker push` |
| Push attempted to the wrong region host | IBM Container Registry hostnames are **regional** (`au.icr.io` for Sydney, `us.icr.io` for Dallas, `de.icr.io` for Frankfurt) | Match the hostname to the namespace location: `au.icr.io` for Sydney (`au-syd`) |
| Container is `Up` in `docker ps`, but `http://localhost:7000` does not open | Container started **without `-p`** port mapping, so port 7000 is not published on the host | Recreate with `-p 7000:7000` (or `-p 8000:7000` if 7000 is busy) |
| `The container name "/..." is already in use` | An existing (even stopped) container already has that name | Remove it first: `docker rm -f <name>` |
| `docker build` fails pulling `node:20` with DNS / `no such host` error | Docker Desktop network or proxy could not resolve `registry-1.docker.io` | Check internet/proxy settings, restart Docker Desktop, and retry — base image layers are cached once pulled |

---

## Git and GitHub Pages Deployment Process

How I upload and update this project on GitHub:

```bash
# Clone (first time only)
git clone https://github.com/harishtiwari2005-sudo/work-flow-station.git
cd work-flow-station

# Stage changes, commit and push to main
git add index.html styles.css app.js data.js README.md screenshots data docker-node-app .gitignore
git status
git commit -m "Add Day 3 Docker process, app screenshots, and updated documentation"
git push origin main
```

How **GitHub Pages** serves the live site:

1. **Settings → Pages → Build and deployment** is set to **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**.
2. Every push to `main` automatically triggers the `pages-build-deployment` workflow.
3. Within ~30–70 seconds the new version is live at `https://harishtiwari2005-sudo.github.io/work-flow-station/` with **HTTPS enforced**.

---

## Security Notes

- Never commit real API keys, passwords, PATs, or `.env` files to GitHub.
- Placeholders (`{API_KEY}`, `{SERVICE_URL}`, `{CLOUDANT_URL}`) are used in all documented commands.
- Credentials typed into Cloudant Explorer or Watson Voice Lab stay **in browser input memory only** — they are never written to `localStorage`, cookies, or git, and are sent **only directly to your IBM Cloud service URL** in the `Authorization` header.
- `.gitignore` ignores `.env`, `.env.*`, `*.pem`, `*.key`, `*.log`, and `node_modules/`. `.dockerignore` in `docker-node-app/` keeps `.env` and `node_modules` out of Docker images.
- Screenshots were checked before publishing so no API keys, passwords, or personal identity documents appear in them. Personal files on my PC (such as WhatsApp chats or government ID/incentive forms) are never uploaded to public repositories.
- If an API key is ever exposed, rotate/regenerate it immediately from the IBM Cloud dashboard.

---

## Author

**Harish Tiwari** — B.Tech Computer Science & Engineering | IBM Cloud Intern

- GitHub: [@harishtiwari2005-sudo](https://github.com/harishtiwari2005-sudo)
- Live app: https://harishtiwari2005-sudo.github.io/work-flow-station/
- Docker Hub: https://hub.docker.com/r/123harish/harish123
