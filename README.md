# IBM Cloud Work-Flow Station

An interactive, **dependency-free** web app and learning journal built for my IBM Cloud internship. Each internship task is documented as its **own separate day** — from Day 1 (Watson AI) to Day 6 (IBM Cloud Container Registry namespace) — with terminal commands, code, and real screenshots.

![HTML5 & CSS3](https://img.shields.io/badge/HTML5-CSS3-17447c?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20(no%20dependencies)-16794c?style=flat-square)
![IBM Cloud](https://img.shields.io/badge/IBM%20Cloud-Watson%20%7C%20Cloudant%20%7C%20ICR-0f62fe?style=flat-square)
![Docker](https://img.shields.io/badge/Docker-Docker%20Hub%20%26%20Minikube-2496ed?style=flat-square)

- **Live demo (GitHub Pages):** https://harishtiwari2005-sudo.github.io/work-flow-station/
- **Author:** Harish Tiwari — B.Tech (Computer Science & Engineering), Prayagraj
- **IBM Cloud region:** Sydney (`au-syd`)
- **Docker Hub repository:** [`123harish/harish123`](https://hub.docker.com/r/123harish/harish123) (public, tag `latest`)
- **IBM Cloud Container Registry image:** `au.icr.io/harishtiwari1/cloudprac:latest` (namespace `harishtiwari1`, Sydney)
- **Companion journal repo:** [`harish-cloud-computing`](https://github.com/harishtiwari2005-sudo/harish-cloud-computing)

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features (6 Modules)](#features-6-modules)
- [Application Screenshots](#application-screenshots)
- [How to Run No Install Needed](#how-to-run-no-install-needed)
- [Project Structure and Code Walkthrough](#project-structure-and-code-walkthrough)
- [Built-in Self-Check 10 Automated Checks](#built-in-self-check-10-automated-checks)
- [Complete Docker Guide (Step 0 to Namespace)](#complete-docker-guide-step-0-to-namespace)
- [Day 1: Watson Speech to Text and Text to Speech](#day-1-watson-speech-to-text-and-text-to-speech)
- [Day 2: IBM Cloudant](#day-2-ibm-cloudant)
- [Day 3: Docker Local Images and Containers](#day-3-docker-local-images-and-containers)
- [Day 4: Docker Hub Push and Pull](#day-4-docker-hub-push-and-pull)
- [Day 5: Minikube Local Kubernetes Cluster](#day-5-minikube-local-kubernetes-cluster)
- [Day 6: Namespace harishtiwari1 and IBM Cloud Container Registry](#day-6-namespace-harishtiwari1-and-ibm-cloud-container-registry)
- [Git and GitHub Pages Deployment Process](#git-and-github-pages-deployment-process)
- [Security Notes](#security-notes)
- [Author](#author)

---

## Project Overview

Work-Flow Station is a single-page application (SPA) written in plain **HTML, CSS, and JavaScript**.

- **No build tools, no npm packages, no backend required** — open `index.html` and it runs.
- **Offline-first:** Works without internet using demo data. Edited documents are saved in browser `localStorage`.
- **Optional live API mode:** Enter your own IBM Cloudant or Watson API URL + API key in the browser to connect to real IBM Cloud services. Credentials stay **in browser memory only**.
- **6-day Learning Journal inside the app:** Every task is its own day card (Day 1 to Day 6) with services badges, links, numbered steps, copyable command cards, and process screenshots.
- **Dedicated Docker Guide tab:** A complete practical Docker handbook on the website covering npm troubleshooting (Step 0), building images & running containers (Part 1), Docker Hub push/pull (Part 2), Minikube (Part 3), and namespace `harishtiwari1` + IBM Cloud Container Registry (Part 4), plus a master error table — with **12 process screenshots**, copyable code blocks, and quick-jump pills. Each section is deep-linkable via `#dg-part-1`, `#dg-part-2`, `#dg-part-3`, `#dg-part-4`, `#dg-npm`.

## Features (6 Modules)

| Tab | What it does |
| --- | --- |
| **Overview** | Internship stats cards (Internship Days `6`, IBM Cloud Services `4`, Database `harish_2004`, Region `au-syd`), key takeaways, and security notes. |
| **Learning Journal** | **6 separate days:** Day 1 Watson STT/TTS, Day 2 Cloudant, Day 3 Docker, Day 4 Docker Hub, Day 5 Minikube, Day 6 Namespace (`harishtiwari1`) + IBM Container Registry. Includes **10 process screenshots** embedded in their respective days. |
| **Docker Guide** | **Complete step-by-step Docker practical guide** on one page: Step 0 (`npm -v` errors & PATH/ExecutionPolicy fixes on any PC), Part 1 (Dockerfile + `.dockerignore` + `docker build` + `docker run` + lifecycle/rebuild commands), Part 2 (Docker Hub repo `123harish/harish123` create/tag/push/pull/Tags verification), Part 3 (Minikube + `kubectl` verified cluster commands), Part 4 (namespace `harishtiwari1` + IBM Cloud `au.icr.io` login/push/verification), and a Master Error & Cheat-Sheet section. Includes **12 process screenshots** (all 10 journal shots + 2 newly captured live verification screenshots), tables, and **Copy** buttons that also work offline via `file://`. |
| **Cloudant Explorer** | Offline CRUD on sample database `harish_2004`: view, search, add, edit, delete, reset demo, and export JSON. Optional live read from IBM Cloudant. |
| **Watson Voice Lab** | Instant browser text-to-speech (`speechSynthesis`) with zero credentials, or live IBM Watson Text to Speech (`en-US_MichaelV3Voice`) using runtime credentials. Includes Stop button. |
| **Self-Check** | Runs **10 automated checks** in the browser verifying journal count, screenshot config, JSON validity, fields, rendering, search, empty state, and state restoration. |

---

## Application Screenshots

All screenshots below were captured from the actual running web app.

### 1. Overview dashboard (Internship Days: 6)

![Overview dashboard](screenshots/app/01-overview.png)

### 2. Learning Journal — Day 1 (Watson AI)

![Learning Journal Day 1](screenshots/app/02-learning-journal-day1.png)

### 3. Learning Journal — Day 3 (Docker Local Images and Containers)

![Learning Journal Day 3 Docker](screenshots/app/03-learning-journal-day3-docker.png)

### 4. Learning Journal — Day 5 (Minikube)

![Learning Journal Day 5 Minikube](screenshots/app/04-learning-journal-day5-minikube.png)

### 5. Cloudant Document Explorer

![Cloudant Document Explorer](screenshots/app/05-cloudant-explorer.png)

### 6. Watson Voice Lab

![Watson Voice Lab](screenshots/app/06-watson-voice-lab.png)

### 7. Self-Check (10/10 checks passed)

![Self-Check 10 out of 10 passed](screenshots/app/07-self-check-passed.png)

### 8. Docker Guide — Overview, Image vs Container and Quick-Jump Navigation

![Docker Guide intro and navigation](screenshots/app/08-docker-guide-intro-npm.png)

### 9. Docker Guide — Part 1: Create Image & Run Container

![Docker Guide build and run](screenshots/app/09-docker-guide-build-run-container.png)

### 10. Docker Guide — Part 3: Minikube Local Kubernetes Cluster

![Docker Guide Minikube](screenshots/app/10-docker-guide-minikube.png)

### 11. Docker Guide — Part 4: Namespace & IBM Cloud Container Registry

![Docker Guide Namespace and IBM Registry](screenshots/app/11-docker-guide-namespace-ibm.png)

---

## How to Run No Install Needed

### Option 1 — Open `index.html` directly

```bash
git clone https://github.com/harishtiwari2005-sudo/work-flow-station.git
cd work-flow-station
```

Double-click **`index.html`** in Chrome, Edge, or Firefox. Everything works offline in demo mode.

### Option 2 — Local web server (recommended for live API calls)

From the project folder in PowerShell:

```powershell
npx serve .
```

Then open the `http://localhost:...` address printed in the terminal.

### Option 3 — GitHub Pages (live)

https://harishtiwari2005-sudo.github.io/work-flow-station/

---

## Project Structure and Code Walkthrough

```text
work-flow-station/
|-- index.html                     # Single-page UI: hero, sticky tab bar, 6 views, forms
|-- styles.css                     # Layout, CSS variables, cards, grids, tables, notes, badges
|-- app.js                         # Logic (IIFE): tabs, journal & Docker Guide render, CRUD, self-checks
|-- data.js                        # window.WORKFLOW_DATA: profile, stats, 6 journal days, sample doc
|-- docker-guide-data.js           # Attaches window.WORKFLOW_DATA.dockerGuide (Docker Guide content)
|-- data/
|   `-- sample-document.json       # Standalone copy of the harish_2004 sample document
|-- docker-node-app/               # Node.js + Express app and Dockerfile (Day 3 - Day 6)
|   |-- app.js
|   |-- Dockerfile
|   |-- package.json
|   |-- package-lock.json
|   `-- .dockerignore
|-- screenshots/
|   |-- app/                       # 11 UI screenshots of this web app
|   `-- process/                   # 12 process screenshots (npm fix, Docker, Hub, Minikube, IBM Registry)
|-- .gitignore                     # Ignores .env, keys, logs, node_modules
`-- README.md                      # This documentation
```

### How the code is organized

| File | Details |
| --- | --- |
| `index.html` | Buttons with `data-tab="overview\|journal\|docker-guide\|cloudant\|watson\|tests"` switch `<section class="view" id="...">` containers by toggling the `.active` class. Loads `data.js` → `docker-guide-data.js` → `app.js` in that order. |
| `styles.css` | CSS variables (`--blue`, `--ok`, `--err`, `--line`), responsive grids (`.stats`, `.form-grid`, `.shot-grid`), sticky `.tabs` navigation bar, `.table-wrap` / `.dg-table` scrollable tables, `.note.info` / `.note.warn` callouts, `.flow-bar` flow pills, dark code blocks `pre`, and green/red `.pass` / `.fail` test styles. |
| `data.js` | `window.WORKFLOW_DATA` containing `profile`, `stats` (4 cards), `journal` (array of **6 day objects** — each with `day`, `title`, `summary`, `services`, optional `links`, `steps`, `commands`, and `images`), `sampleDocument`, `takeaways`, and `securityNotes`. Zero secrets stored here. |
| `docker-guide-data.js` | Extends `window.WORKFLOW_DATA.dockerGuide` without touching journal/sample fields: `flow`, `introTable`, global `notes`, and `parts` (Step 0 `dg-npm`, Part 1 `dg-part-1`, Part 2 `dg-part-2`, Part 3 `dg-part-3`, Part 4 `dg-part-4`, Reference `dg-errors`) — each with `tables`, `steps`, `codeBlocks`, `images`, `links`, and `notes`. |
| `app.js` | Wrapped in an IIFE with `"use strict"`. Runs `renderOverview()`, `renderJournal()`, `renderDockerGuide()`, and `renderDocs()` on startup, plus hash deep-link routing on load. |

Key `app.js` behaviors:

- **XSS protection:** `escapeHtml()` escapes `& < > " '` on every value rendered into `innerHTML` (names, JSON, command text, table cells, image paths/captions).
- **Journal cards:** Each entry renders with an anchor ID `#day-day-1` … `#day-day-6`, service `.badge` chips, external links restricted to `https://` (`rel="noopener noreferrer"`), ordered steps, command cards with **Copy command**, and a clickable screenshot grid (`<figure>` + full-size link).
- **Docker Guide cards:** Renders the flow diagram pills (`app.js + Dockerfile` → `docker build` → `IMAGE` → `docker run -p 7000:7000` → `CONTAINER`), quick-jump pills, scrollable `.dg-table` tables, info/warning callouts, copyable code blocks (`Copy` → `"Copied!"` confirmation), and all 12 process screenshots. **Copy** uses `navigator.clipboard.writeText` on HTTPS and falls back to a hidden `<textarea>` + `execCommand("copy")` so copying also works offline via `file://`.
- **Deep links:** Opening `https://harishtiwari2005-sudo.github.io/work-flow-station/#dg-part-2` opens the Docker Guide tab directly at Docker Hub; `#dg-part-3` opens Minikube; `#dg-part-4` opens Namespace; `#dg-npm` opens the npm fix; `#day-day-3` opens Learning Journal Day 3.
- **Local storage & CRUD:**
  - Storage key: `workflow_station_docs_v1`.
  - Editable fields (`DOC_FIELDS`): `id`, `name`, `department`, `email`, `subject`, `location`, `lecture_response`, `lab_response`.
  - Add requires non-empty `id` and `name`; auto-creates `_id` (`<id>-<hex timestamp>`) and `_rev` (`"1-local"`). Edit preserves `_id` and `_rev`. Delete, Reset demo, and Export JSON (`harish_2004.json` via `Blob`) are all local.
- **Live API calls (optional):** Use `fetch` with `Authorization: Basic base64("apikey:" + key)`. API keys entered into `<input type="password">` are **never saved to `localStorage`**. If CORS or network errors occur, a clear red message is shown and local data is preserved.

### Sample Cloudant document (`harish_2004`)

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

---

## Built-in Self-Check 10 Automated Checks

Open **Self-Check → Run checks** in the app (or on the live site). Expected result: **10/10 checks passed**.

1. Data loaded with 6 journal days
2. Database name is `harish_2004`
3. Sample document parses as valid JSON
4. Cloudant `_id` and `_rev` present
5. Required profile fields present (all 8 `DOC_FIELDS`)
6. Journal uses 10 local process screenshots (all under `screenshots/process/`)
7. Document list renders with 1 document
8. Search filter works (`dbms` matches the sample doc)
9. Search returns empty state (`no-match-xyz` returns count `0`)
10. State restored after checks (test does not alter saved data)

---

## Complete Docker Guide (Step 0 to Namespace)

The website's **Docker Guide** tab presents this whole workflow interactively (on the live site or offline in `index.html`). Every section has a direct link that opens that exact section on the website:

| Website Docker Guide section | Covers | Direct link on live website |
| --- | --- | --- |
| **Step 0 · Prerequisite** (`#dg-npm`) | Node.js / npm check, why `npm -v` fails on any PC, PowerShell policy fix, PATH fix | https://harishtiwari2005-sudo.github.io/work-flow-station/#dg-npm |
| **Part 1 · Docker Image & Container** (`#dg-part-1`) | `app.js`, `package.json`, `Dockerfile` line-by-line, `.dockerignore`, `docker build`, `docker run`, flags, lifecycle & rebuild | https://harishtiwari2005-sudo.github.io/work-flow-station/#dg-part-1 |
| **Part 2 · Docker Hub Process** (`#dg-part-2`) | Create repo on Docker Hub, `docker login`, `docker tag` (correct order), `docker push`, `docker pull`, Tags page | https://harishtiwari2005-sudo.github.io/work-flow-station/#dg-part-2 |
| **Part 3 · Minikube Process** (`#dg-part-3`) | `minikube start/status/profile list/ip`, `kubectl` context, `get nodes -o wide`, `get namespaces`, `get pods -A` | https://harishtiwari2005-sudo.github.io/work-flow-station/#dg-part-3 |
| **Part 4 · Namespace & IBM Registry** (`#dg-part-4`) | `ibmcloud login` (`au-syd`), plugin install, namespace `harishtiwari1`, `ibmcloud cr login`, tag & push to `au.icr.io` | https://harishtiwari2005-sudo.github.io/work-flow-station/#dg-part-4 |
| **Reference · Errors & Cheat-Sheet** (`#dg-errors`) | Master error-and-fix table across npm, Docker, Hub, Minikube and IBM Cloud + one practice block | https://harishtiwari2005-sudo.github.io/work-flow-station/#dg-errors |

### Step 0: Why `npm -v` errors on a PC (and how to fix it)

`npm -v` needs **no internet** — it only prints the locally installed npm version. If `npm -v` fails while `node -v` works, match the error message below:

| Error message you see | Cause | Exact fix |
| --- | --- | --- |
| `npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system.` | PowerShell `ExecutionPolicy` is `Restricted`, which blocks `npm.ps1` (`node -v` works because `node.exe` is a `.exe`, not a `.ps1` script) | Run `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`, press **`Y`**, then `npm -v`. **No Admin rights needed** (`CurrentUser` scope only). Instant alternative without changing any setting: **`npm.cmd -v`** (or `npm.cmd install express`). |
| `'npm' is not recognized...` / `The term 'npm' is not recognized...` | Node.js not installed, `C:\Program Files\nodejs` missing from PATH, or an old PowerShell/VS Code window opened before install | 1) Close **all** PowerShell, CMD and VS Code windows and open a new PowerShell. 2) Run `Test-Path "C:\Program Files\nodejs\npm.cmd"`. If `True`, add `C:\Program Files\nodejs` to User `Path`. If `False`, install Node.js LTS (`.msi`) from [nodejs.org](https://nodejs.org) with **Add to PATH** ticked and restart the PC. |
| `'node' is not recognized` (both `node -v` and `npm -v` fail) | Node.js itself is not installed or install is incomplete/corrupted | Install fresh Node.js LTS from [nodejs.org](https://nodejs.org). If Node.js already shows in Settings → Apps, uninstall it first, then install fresh and restart. |
| `npm` works in normal PowerShell, fails inside VS Code terminal | VS Code was launched before Node.js was installed and kept the old PATH | Close **all** VS Code windows completely and reopen VS Code (not just `+` for a new terminal). |

PATH fix command (only when `Test-Path "C:\Program Files\nodejs\npm.cmd"` is `True`):

```powershell
[Environment]::SetEnvironmentVariable("Path", [Environment]::GetEnvironmentVariable("Path","User") + ";C:\Program Files\nodejs", "User")
# Close PowerShell and open a NEW window afterwards, then run: npm -v
```

**Screenshot — Step 0 (real capture on my PC, policy left unchanged):** `node -v` returns `v26.15.1`, `npm -v` shows the `npm.ps1` `Restricted` policy block, `npm.cmd -v` returns `11.21.3`, `Get-ExecutionPolicy` shows `Restricted`, and `Test-Path` returns `True`:

![Node.js and npm version check plus npm.ps1 PowerShell ExecutionPolicy fix](screenshots/process/11-nodejs-npm-version-powershell-fix.png)

### Part 1 essentials: `.dockerignore`, rebuild rule and live build/run proof

`.dockerignore` (keeps large local `node_modules` and any secret `.env` files out of the build context):

```text
node_modules
npm-debug.log
.git
.env
.env.*
```

**Rebuild rule:** `docker restart` does **not** load edited `app.js` code because the old code is frozen in the container's image. After editing code:

```powershell
docker rm -f my-node-container
docker build -t harishtiwari:latest .
docker run -d --name my-node-container -p 7000:7000 harishtiwari:latest
```

**Screenshot — Part 1 live verification on my PC:** real `docker build -t harish-guide-demo .` (layers `CACHED`), `docker images`, `docker run -d --name wfs-guide-demo -p 7000:7000 ...`, container `Up` with `0.0.0.0:7000->7000/tcp`, `curl.exe http://localhost:7000` returning **`Hello docker`** and `docker logs` printing **`hi`** (the temporary demo container and image were removed right after verification):

![Live docker build, docker run, docker ps and curl verification](screenshots/process/12-docker-build-run-curl-verify.png)

Parts 2, 3 and 4 (Docker Hub repo process, Minikube process, and namespace `harishtiwari1` + IBM Cloud Container Registry process) are documented in full detail below in [Day 4](#day-4-docker-hub-push-and-pull), [Day 5](#day-5-minikube-local-kubernetes-cluster) and [Day 6](#day-6-namespace-harishtiwari1-and-ibm-cloud-container-registry), and also shown side-by-side inside the website's **Docker Guide** tab.

---

## Day 1: Watson Speech to Text and Text to Speech

**Goal:** Provision two IBM Watson AI services on IBM Cloud in **Sydney (`au-syd`)** and call their REST APIs using `curl` with an API key.

| Service | What it does | Endpoint |
| --- | --- | --- |
| **Watson Speech to Text** | Converts spoken audio into a JSON transcript with confidence scores | `POST {SERVICE_URL}/v1/recognize` |
| **Watson Text to Speech** | Converts text into natural-sounding audio saved as WAV | `POST {SERVICE_URL}/v1/synthesize?voice=en-US_MichaelV3Voice` |

Steps:

1. Log in to [IBM Cloud](https://cloud.ibm.com) → **Catalog** → search **Speech to Text** → choose region **Sydney (`au-syd`)** and Lite/Free plan → **Create**.
2. Repeat for **Text to Speech**.
3. On each service's **Manage / Credentials** page, copy the **API key** and **Service URL**.
4. Run the requests below (replace `{API_KEY}` and `{SERVICE_URL}` locally — never paste real keys on GitHub):

Speech to Text (FLAC audio to text):

```bash
curl -X POST -u "apikey:{API_KEY}" \
  --header "Content-Type: audio/flac" \
  --data-binary "@audio-file.flac" \
  "{SERVICE_URL}/v1/recognize"
```

Text to Speech (text to WAV audio):

```bash
curl -X POST -u "apikey:{API_KEY}" \
  --header "Content-Type: application/json" \
  --header "Accept: audio/wav" \
  --data '{"text":"hello world"}' \
  --output hello_world.wav \
  "{SERVICE_URL}/v1/synthesize?voice=en-US_MichaelV3Voice"
```

> Windows PowerShell tip: PowerShell's `curl` is an alias for `Invoke-WebRequest`. Use `curl.exe` when pasting curl commands in PowerShell, or run them in Git Bash / Linux / macOS.

You can also try both services interactively inside this app's **Watson Voice Lab** (browser speech works without any API key).

---

## Day 2: IBM Cloudant

**Goal:** Create a managed **Cloudant NoSQL database** on IBM Cloud, create database `harish_2004`, and store a JSON document.

Steps:

1. IBM Cloud console → **Catalog** → search **Cloudant** → region **Sydney (`au-syd`)**, plan **Lite**, authentication **IAM** → **Create**.
2. Open the instance and click **Launch Dashboard** (or **Service credentials** → New credential to get API key + URL for `curl`).
3. In Cloudant Dashboard open **Databases** → **Create Database** → name **`harish_2004`** (Non-partitioned) → **Create**.
4. Open `harish_2004` → **Create Document** → paste the sample JSON from above → **Create Document**.
5. Cloudant automatically adds `_id` (unique ID) and `_rev` (revision version).

Fetch all documents via REST API:

```bash
curl -X GET -u "apikey:{API_KEY}" \
  "{CLOUDANT_URL}/harish_2004/_all_docs?include_docs=true"
```

Inside **this app**, open **Cloudant Explorer** to add, edit, search, delete, reset, or export documents offline, or expand the live-connect panel to fetch real documents from `harish_2004`.

---

## Day 3: Docker Local Images and Containers

**Goal (this day = Docker only):** Write a Node.js + Express app, write a `Dockerfile`, build a **Docker image** locally, run a **container**, and verify it on port `7000`.

| Concept | Meaning |
| --- | --- |
| **Dockerfile** | Text recipe with instructions (`FROM`, `WORKDIR`, `COPY`, `RUN`, `EXPOSE`, `CMD`) to build an image |
| **Image** | Packaged, read-only template with base OS + Node.js 20 + `express` + `app.js` |
| **Container** | A running instance of that image on your computer |
| **Port mapping (`-p 7000:7000`)** | Connects host port `7000` to container port `7000` so browser `localhost:7000` works |

Source code (full files in [`docker-node-app/`](docker-node-app)):

`app.js`:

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

`Dockerfile`:

```dockerfile
FROM node:20
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 7000
CMD ["node", "app.js"]
```

| Dockerfile line | Purpose |
| --- | --- |
| `FROM node:20` | Official Node.js 20 base image |
| `WORKDIR /app` | Working directory inside the container |
| `COPY package*.json ./` | Copy dependency manifests first to use Docker layer caching |
| `RUN npm install` | Install `express` during build |
| `COPY . .` | Copy app source (`app.js`) into `/app` |
| `EXPOSE 7000` | Document container port 7000 |
| `CMD ["node", "app.js"]` | Command run when a container starts |

Terminal commands (PowerShell):

```powershell
cd C:\Users\Haris\OneDrive\Desktop\Docprac

# 1. Test Node.js locally first
npm install express
node app.js
# (Open http://localhost:7000 -> "Hello docker", then Ctrl+C)

# 2. Build the Docker image
docker build -t harishtiwari:latest .
docker images

# 3. Run a container in background with port mapping
docker run -d --name my-node-container -p 7000:7000 harishtiwari:latest
docker ps
curl.exe http://localhost:7000
docker logs my-node-container

# 4. Stop and remove when finished
docker stop my-node-container
docker rm my-node-container
```

Local image details: name `harishtiwari:latest`, image ID **`0dd01e3c1ad8`**, Docker 29 `docker images` shows `DISK USAGE 1.59GB` and `CONTENT SIZE 401MB` (uncompressed; Docker Hub shows compressed `382 MB`). `docker-node-app/.dockerignore` excludes `node_modules` and `.env` from builds.

> **Also see on the website:** the **Docker Guide** tab's [Part 1](https://harishtiwari2005-sudo.github.io/work-flow-station/#dg-part-1) has the Dockerfile line-by-line table, `docker run` flags table, lifecycle commands (`stop`, `start`, `exec -it`, `logs -f`, `rm -f`, `rmi`), rebuild instructions, and the [live build/run proof screenshot](#complete-docker-guide-step-0-to-namespace).

**Screenshot — Day 3: VS Code showing the Express app, `Dockerfile`, and `npm install` (65 packages added):**

![Day 3 VS Code npm install and Dockerfile](screenshots/process/01-nodejs-npm-install-vscode.png)

---

## Day 4: Docker Hub Push and Pull

**Goal (this day = Docker Hub only):** Upload the local Docker image to **Docker Hub** under repository **`123harish/harish123`** and verify it on the Docker Hub website.

Before starting, create an empty public repo on [hub.docker.com](https://hub.docker.com/repositories): **Repositories → Create repository →** Name `harish123` (under account `123harish`), Public → **Create**.

Terminal commands (PowerShell):

```powershell
# 1. Authenticate with Docker Hub
docker login

# 2. Tag the local image (SOURCE local first, DESTINATION Hub second)
docker tag harishtiwari:latest 123harish/harish123:latest

# 3. Push the IMAGE to Docker Hub
docker push 123harish/harish123:latest

# 4. Pull back to verify
docker pull 123harish/harish123:latest
```

What happened in my terminal (real run):

- **Mistake I made:** I ran `docker tag 123harish/harish123 harishtiwari:latest` (arguments reversed) and got:
  `Error response from daemon: No such image: 123harish/harish123:latest`
- **Fix:** `docker tag harishtiwari:latest 123harish/harish123:latest` succeeded.
- **Push result:** All layers uploaded (`Pushed`) and finished with `latest: digest: sha256:0dd01e3c1ad8d848533d7f8856074bd32366aec2e306a4d8cd8a641f2e82db63 size: 856`.
- **Pull result:** `latest: Pulling from 123harish/harish123` with matching `Digest: sha256:0dd01e3c1ad8...`.
- **Website verification:** On the Docker Hub **Tags** page for `123harish/harish123`, tag **`latest`** shows `linux/amd64`, **compressed size `382 MB`**, and image digest **`4524c55a4687`**.

Anyone can run my public image with:

> **Also on the website:** [Docker Guide Part 2](https://harishtiwari2005-sudo.github.io/work-flow-station/#dg-part-2) has the full Docker Hub step-by-step checklist and verified values in one place.

```powershell
docker pull 123harish/harish123:latest
docker run -d --name harish-from-hub -p 7000:7000 123harish/harish123:latest
curl.exe http://localhost:7000
```

**Screenshot — Day 4a: Terminal showing `docker images`, the tag-order error, correct `docker tag`, `docker push` and `docker pull`:**

![Day 4 Docker Hub push and pull in terminal](screenshots/process/03-docker-hub-tag-push-pull-terminal.png)

**Screenshot — Day 4b: Docker Hub website Tags page confirming `123harish/harish123:latest` is live:**

![Day 4 Docker Hub Tags page showing latest live](screenshots/process/04-docker-hub-tags-latest-live.png)

---

## Day 5: Minikube Local Kubernetes Cluster

**Goal (this day = Minikube only):** Start and verify a **local Kubernetes cluster** using **Minikube** with the **Docker** driver and manage it using `kubectl`.

### My verified Minikube environment (checked live on my PC)

| Item | Verified value on my system |
| --- | --- |
| Minikube version | `v1.39.0` (path `C:\Program Files\Kubernetes\Minikube\minikube.exe`) |
| Driver | `docker` (Minikube runs inside a Docker container — see the `minikube` container in Docker Desktop) |
| Container runtime | `containerd` (`containerd://2.3.4`) |
| Kubernetes version | `v1.37.0` |
| Profile / kubectl context | `minikube` (`kubectl config current-context` returns `minikube`) |
| Node name, status, role | `minikube`, **Ready**, `control-plane` (1 node) |
| Node IP | `192.168.49.2` |
| Node OS | `Debian GNU/Linux 12 (bookworm)` |
| Cluster components (`minikube status`) | `host: Running`, `kubelet: Running`, `apiserver: Running`, `kubeconfig: Configured` |

Terminal commands (PowerShell):

```powershell
# 1. Start Minikube (creates/starts the 'minikube' container in Docker)
minikube start

# 2. Check Minikube health and version
minikube version
minikube status
minikube profile list
minikube ip

# 3. Make sure kubectl targets Minikube, then check nodes
kubectl config current-context
kubectl get nodes -o wide
kubectl cluster-info

# 4. Check namespaces and system pods across the whole cluster
kubectl get namespaces
kubectl get pods -A

# 5. Pause / resume cluster when needed
minikube stop
minikube start
```

What `kubectl get pods -A` showed on my machine: all **9** system pods in the **`kube-system`** namespace running (`Running` / `1/1 READY`) — `coredns` (2 pods), `etcd-minikube`, `kindnet`, `kube-apiserver-minikube`, `kube-controller-manager-minikube`, `kube-proxy`, `kube-scheduler-minikube`, and `storage-provisioner`.

> **Two different meanings of "namespace" (important for interviews):**
> - **Kubernetes namespace (Day 5):** A virtual partition *inside a Kubernetes cluster* for grouping pods/services (e.g., `kube-system` holds cluster components).
> - **IBM Cloud Container Registry namespace (Day 6):** A registry path name on IBM Cloud (`au.icr.io/<namespace>/<repo>`) used to organize pushed Docker images — mine is `harishtiwari1`. It is **not** a Kubernetes namespace.

### Optional practice: run my Day 4 Docker Hub image on Minikube

These are practice commands to deploy an image into Minikube (public image pulled from Docker Hub):

> **Also on the website:** [Docker Guide Part 3](https://harishtiwari2005-sudo.github.io/work-flow-station/#dg-part-3) has the verified Minikube environment table and copyable `minikube` + `kubectl` blocks.

```powershell
kubectl create deployment harish-node --image=123harish/harish123:latest
kubectl expose deployment harish-node --type=NodePort --port=7000
kubectl get pods
kubectl get services
kubectl port-forward service/harish-node 7000:7000
# Then open http://localhost:7000 (Ctrl+C to stop port-forward)
```

**Screenshot — Day 5a: Live verified Minikube and kubectl command outputs on my PC (`minikube status`, `profile list`, `kubectl get nodes -o wide`, `kubectl get pods -A`, `minikube ip`):**

![Day 5 verified minikube status and kubectl nodes and pods](screenshots/process/10-minikube-status-kubectl-nodes-pods.png)

**Screenshot — Day 5b: Docker Desktop showing the running `minikube` node container alongside `minikube status` and `kubectl version` in PowerShell:**

![Day 5 Docker Desktop minikube container and minikube status](screenshots/process/02-docker-desktop-containers-minikube.png)

---

## Day 6: Namespace harishtiwari1 and IBM Cloud Container Registry

**Goal (this day = Namespace and IBM Cloud Container Registry):** Create an IBM Cloud Container Registry **namespace** named **`harishtiwari1`** in **Sydney (`au-syd`)**, log Docker into the registry, and push the image from Day 3/4 to `au.icr.io/harishtiwari1/cloudprac:latest`.

> **Also on the website:** [Docker Guide Part 4](https://harishtiwari2005-sudo.github.io/work-flow-station/#dg-part-4) and [Errors & Cheat-Sheet](https://harishtiwari2005-sudo.github.io/work-flow-station/#dg-errors) bring the whole namespace + `au.icr.io` process and every error fix onto one page.

In IBM Cloud Container Registry, a **namespace** is a unique name that groups your repositories under a regional registry host:

```text
<registry-host>/<namespace>/<repository>:<tag>
au.icr.io/harishtiwari1/cloudprac:latest
└──┬──┘ └────┬─────┘ └───┬───┘ └──┬─┘
registry  namespace   repository  tag
```

### 6.1 Log in to IBM Cloud and install the plugin

```powershell
# Log in to IBM Cloud. A numbered region list appears; enter 1 for au-syd (Sydney).
# If your account uses a federated ID, use: ibmcloud login --sso
ibmcloud login

# Install the Container Registry plug-in (installed version on my PC: container-registry[cr] 1.4.2)
ibmcloud plugin install container-registry -r "IBM Cloud"

# Set registry region explicitly to Sydney
ibmcloud cr region-set au-syd
ibmcloud cr region
```

`ibmcloud cr region` displays the registry host currently targeted by the CLI. For my namespace `harishtiwari1` created in **Sydney**, the registry host used in `docker tag` and `docker push` is always **`au.icr.io`**.

**Screenshot — Day 6a: `ibmcloud login` (region `au-syd` selected) and `ibmcloud plugin install container-registry`:**

![Day 6 IBM Cloud login and plugin install](screenshots/process/05-ibmcloud-login-cr-plugin.png)

### 6.2 Create namespace `harishtiwari1` in Sydney

CLI option:

```powershell
ibmcloud cr namespace-add harishtiwari1
ibmcloud cr namespace-list
```

Console UI option (how I verified it visually):

1. Open [IBM Cloud console](https://cloud.ibm.com) → **Containers → Container Registry → Namespaces** (direct link: https://cloud.ibm.com/containers/registry/namespaces).
2. Click **Create namespace**.
3. Set **Name:** `harishtiwari1`, **Location:** **Sydney**, **Resource group:** `Default`, **Retention policy:** **Retain all images** → **Create**.

**Screenshot — Day 6b: Namespace `harishtiwari1` created in Sydney in the IBM Cloud console:**

![Day 6 namespace harishtiwari1 created in Sydney](screenshots/process/06-namespace-harishtiwari1-created.png)

### 6.3 Log Docker into IBM Registry, tag and push

`ibmcloud cr login` is **mandatory** before pushing — `docker login` only covers Docker Hub, not `au.icr.io`.

```powershell
# Log Docker into IBM Cloud Container Registry (outputs: Logged in to 'au.icr.io')
ibmcloud cr login

# Tag the image with the IBM registry path
docker tag harishtiwari:latest au.icr.io/harishtiwari1/cloudprac:latest
# (Alternatively: docker tag 123harish/harish123:latest au.icr.io/harishtiwari1/cloudprac:latest)

# Push to namespace harishtiwari1
docker push au.icr.io/harishtiwari1/cloudprac:latest

# Verify from CLI
ibmcloud cr image-list
ibmcloud cr image-digests
```

Verified `ibmcloud cr image-list` output:

```text
Repository                          Tag      Digest         Namespace       Size
au.icr.io/harishtiwari1/cloudprac   latest   0dd01e3c1ad8   harishtiwari1   ...
```

The image digest `0dd01e3c1ad8` is **identical** on my PC, on Docker Hub, and in IBM Cloud Container Registry — proving it is the exact same image.

**Screenshot — Day 6c: `ibmcloud cr login` (`Logged in to 'au.icr.io'`) followed by successful `docker push`:**

![Day 6 cr login and docker push success](screenshots/process/07-cr-login-push-success-terminal.png)

**Screenshot — Day 6d: Namespace `harishtiwari1` showing Repository count `1` and Image count `3` after upload:**

![Day 6 namespace image count updated](screenshots/process/08-namespace-images-updated.png)

**Screenshot — Day 6e: IBM Cloud Container Registry console Namespaces page showing `au.icr.io/harishtiwari1/cloudprac` inside namespace `harishtiwari1` (Sydney, Default resource group):**

![Day 6 IBM Cloud Container Registry console verified](screenshots/process/09-ibm-registry-console-verified.png)

### Image vs Container — what gets pushed to Docker Hub and IBM Cloud?

| Concept | What it is | Pushed to a registry? |
| --- | --- | --- |
| **Image** | Packaged template (OS + runtime + dependencies + code) | **Yes** — `docker push` pushes an **image** |
| **Container** | A running instance of an image on a computer | **No** — containers are never pushed; you push the image they were built from |

> **Why Image count = 3 while Repository count = 1?** A modern multi-arch Docker push uploads an **OCI Image Index** plus its platform manifests. IBM Cloud counts those manifest objects under "Image count", while all of them belong to the **1 repository** `cloudprac`.

### Errors I faced and how I fixed them (across Docker, Docker Hub, and IBM Registry)

| Error I saw | Cause | Fix |
| --- | --- | --- |
| `docker tag 123harish/harish123 harishtiwari:latest` → `No such image: 123harish/harish123:latest` | Reversed `docker tag` arguments | Put existing local image first: `docker tag harishtiwari:latest 123harish/harish123:latest` |
| `docker push au.icr.io/harishtiwari1/cloudprac:latest` → `Authorization required` | Not logged in to IBM Cloud Container Registry | Run `ibmcloud login` then `ibmcloud cr login` before `docker push` |
| Using wrong IBM registry domain (`us.icr.io` / `de.icr.io` for a Sydney namespace) | Registry domains are regional | Use `au.icr.io` for Sydney (`au-syd`) namespace `harishtiwari1` |
| Container `Up` in `docker ps`, but `localhost:7000` does not open | Started container without `-p` port mapping | Run with `-p 7000:7000` (or `-p 8000:7000` if host port is busy) |
| `The container name "..." is already in use` | Old container still holds that name | `docker rm -f <name>` then `docker run` again |
| `kubectl` connects to wrong cluster or fails | Current kubeconfig context is not `minikube` | Run `minikube start` and `kubectl config use-context minikube` |

---

## Git and GitHub Pages Deployment Process

```bash
git clone https://github.com/harishtiwari2005-sudo/work-flow-station.git
cd work-flow-station

git add index.html styles.css app.js data.js docker-guide-data.js README.md screenshots data docker-node-app .gitignore
git status
git commit -m "Add complete Docker Guide tab (npm fix, image/container, Docker Hub, Minikube, namespace) with screenshots"
git push origin main
```

- GitHub Pages is enabled under **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.
- Every push to `main` triggers `pages-build-deployment`; the updated site is live at https://harishtiwari2005-sudo.github.io/work-flow-station/ in about 30–70 seconds with HTTPS enforced.

---

## Security Notes

- Never commit API keys, passwords, PATs, or `.env` files to GitHub. Placeholders (`{API_KEY}`, `{SERVICE_URL}`, `{CLOUDANT_URL}`) are used in all documentation.
- Credentials typed into Cloudant Explorer or Watson Voice Lab remain **in browser memory only** — never written to `localStorage` or git.
- `.gitignore` excludes `.env`, `.env.*`, `*.pem`, `*.key`, `*.log`, and `node_modules/`. `docker-node-app/.dockerignore` excludes `.env` and `node_modules` from Docker images.
- All published screenshots were checked so they do **not** contain passwords, API tokens, or personal identity documents. Private screenshots on my computer (WhatsApp chats, government ID/incentive forms) were deliberately **excluded**.
- If any IBM Cloud API key is ever exposed publicly, rotate it immediately in the IBM Cloud dashboard.

---

## Author

**Harish Tiwari** — B.Tech Computer Science & Engineering | IBM Cloud Intern

- GitHub: [@harishtiwari2005-sudo](https://github.com/harishtiwari2005-sudo)
- Live app: https://harishtiwari2005-sudo.github.io/work-flow-station/
- Docker Hub: https://hub.docker.com/r/123harish/harish123
