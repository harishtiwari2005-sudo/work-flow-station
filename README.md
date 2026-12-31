# IBM Cloud Work-Flow Station

An interactive, **dependency-free** web app and learning journal for my IBM Cloud internship. Each task is documented as its **own separate day** (Day 1 to Day 7 — Day 7 covers Postman GET & POST) with terminal commands and real screenshots.

- **Live demo (GitHub Pages):** https://harishtiwari2005-sudo.github.io/work-flow-station/
- **Author:** Harish Tiwari — B.Tech (Computer Science & Engineering), Prayagraj
- **IBM Cloud region:** Sydney (`au-syd`)
- **Docker Hub repository:** [`123harish/harish123`](https://hub.docker.com/r/123harish/harish123) (public, tag `latest`)
- **IBM Cloud Container Registry image:** `au.icr.io/harishtiwari1/cloudprac:latest` (namespace `harishtiwari1`, Sydney)
- **Companion journal repo:** [`harish-cloud-computing`](https://github.com/harishtiwari2005-sudo/harish-cloud-computing)

---

## Features

| Tab | What it does |
| --- | --- |
| **Overview** | Internship stats (Internship Days `7`, IBM Cloud Services `4`, Database `harish_2004`, Region `au-syd`) and security notes. |
| **Learning Journal** | 7 separate day cards (Day 1–6 internship tasks + Day 7 Postman GET/POST) with terminal commands (copy button) and process screenshots. |
| **Cloudant Explorer** | Offline CRUD demo for `harish_2004` (view/search/add/edit/delete/export JSON). Optional live read from IBM Cloudant. |
| **Watson Voice Lab** | Browser text-to-speech (no key) or IBM Watson Text to Speech with your own credentials. |
| **Self-Check** | Runs 10 automated checks in the browser (7 journal days, 14 process screenshots, CRUD, search, export/restore). |

### Application Screenshots

| Overview | Day 1 (Watson) | Day 3 (Docker) |
| --- | --- | --- |
| ![Overview](screenshots/app/01-overview.png) | ![Day 1](screenshots/app/02-learning-journal-day1.png) | ![Day 3 Docker](screenshots/app/03-learning-journal-day3-docker.png) |

| Day 5 (Minikube) | Cloudant Explorer | Self-Check (10/10) |
| --- | --- | --- |
| ![Day 5 Minikube](screenshots/app/04-learning-journal-day5-minikube.png) | ![Cloudant Explorer](screenshots/app/05-cloudant-explorer.png) | ![Self-Check](screenshots/app/07-self-check-passed.png) |

**Day 7 (Postman GET & POST) in Learning Journal:**

![Day 7 Postman](screenshots/app/08-learning-journal-day7-postman.png)

---

## How to Run (No install needed)

1. **Open locally:** double-click `index.html` in Chrome/Edge/Firefox (works offline with demo data).
2. **Local server (optional):** `npx serve .` then open the printed localhost URL.
3. **Live:** https://harishtiwari2005-sudo.github.io/work-flow-station/

---

## Project Structure

```text
work-flow-station/
|-- index.html                 # Single-page UI (tabs/views)
|-- styles.css                 # Styles
|-- app.js                     # App logic (journal render, CRUD, voice lab, self-check)
|-- data.js                    # 6-day journal data + sample Cloudant document (no secrets)
|-- data/sample-document.json  # Sample harish_2004 document
|-- docker-node-app/           # Day 3 Node.js + Docker source
|   |-- app.js
|   |-- Dockerfile
|   |-- package.json
|   |-- package-lock.json
|   `-- .dockerignore
|-- screenshots/
|   |-- app/                   # App UI screenshots
|   `-- process/               # Terminal/process screenshots (Docker, Hub, Minikube, IBM CR, Postman)
`-- README.md
```

---

## Day 1 — Watson Speech to Text & Text to Speech

Provisioned IBM Watson Speech to Text and Text to Speech in **Sydney (`au-syd`)** and called APIs using `curl` (`apikey` + service URL placeholders only).

```bash
# Speech to Text (audio -> text)
curl -X POST -u "apikey:{API_KEY}" \
  --header "Content-Type: audio/flac" \
  --data-binary "@audio-file.flac" \
  "{SERVICE_URL}/v1/recognize"

# Text to Speech (text -> audio)
curl -X POST -u "apikey:{API_KEY}" \
  --header "Content-Type: application/json" \
  --header "Accept: audio/wav" \
  --data '{"text":"hello world"}' \
  --output hello_world.wav \
  "{SERVICE_URL}/v1/synthesize?voice=en-US_MichaelV3Voice"
```

---

## Day 2 — IBM Cloudant (NoSQL)

Created Cloudant instance in `au-syd`, created database **`harish_2004`**, and stored a JSON document (Cloudant adds `_id` and `_rev`).

```bash
curl -X GET -u "apikey:{API_KEY}" \
  "{CLOUDANT_URL}/harish_2004/_all_docs?include_docs=true"
```

---

## Day 3 — Docker (Dockerfile, Image, Container) — Terminal Process

Project folder: `C:\Users\Haris\OneDrive\Desktop\Docprac` (source also in [`docker-node-app/`](docker-node-app)).

**Terminal process (step by step):**

```powershell
# 1. Go to project folder
cd C:\Users\Haris\OneDrive\Desktop\Docprac

# 2. Check Node.js version
node -v

# 3. Check npm version
npm -v

# 4. Install Express
npm install express

# 5. Run app locally (test)
node app.js
# Open http://localhost:7000  -> Hello docker
# Press Ctrl+C to stop

# 6. Install Docker package (npm)
npm install docker

# 7. Check Docker version
docker --version

# 8. Generate Docker image (build)
docker build -t harishtiwari:latest .
docker images

# 9. Generate / run Docker container
docker run -d --name my-node-container -p 7000:7000 harishtiwari:latest
docker ps
curl.exe http://localhost:7000
docker logs my-node-container
```

**`app.js`**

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

**`Dockerfile`**

```dockerfile
FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 7000

CMD ["node", "app.js"]
```

**Process screenshots (terminal):**

![Node and npm version check](screenshots/process/11-nodejs-npm-version-powershell-fix.png)

![VS Code terminal - npm install express and project files](screenshots/process/01-nodejs-npm-install-vscode.png)

![Docker build image, run container, curl and logs](screenshots/process/12-docker-build-run-curl-verify.png)

---

## Day 4 — Docker Hub (Create Repo and Push Image)

Docker Hub repository: **`123harish/harish123`** (public).

```powershell
# 1. Login to Docker Hub
docker login

# 2. Tag local image for Docker Hub repo
docker tag harishtiwari:latest 123harish/harish123:latest

# 3. Push image to Docker Hub
docker push 123harish/harish123:latest

# 4. Pull image (verify)
docker pull 123harish/harish123:latest
```

**Screenshots:**

![Docker Hub tag push pull terminal](screenshots/process/03-docker-hub-tag-push-pull-terminal.png)

![Docker Hub repository tags page latest](screenshots/process/04-docker-hub-tags-latest-live.png)

---

## Day 5 — Minikube (Local Kubernetes Cluster)

Minikube runs a local Kubernetes cluster (Docker driver). Commands used:

```powershell
# 1. Start Minikube
minikube start

# 2. Check version / status / profile / IP
minikube version
minikube status
minikube profile list
minikube ip

# 3. kubectl context and cluster info
kubectl config current-context
kubectl config use-context minikube
kubectl cluster-info

# 4. Check nodes, namespaces and pods
kubectl get nodes -o wide
kubectl get namespaces
kubectl get pods -A

# 5. Stop Minikube (when done)
minikube stop
```

**Screenshots:**

![Minikube status kubectl nodes pods](screenshots/process/10-minikube-status-kubectl-nodes-pods.png)

![Docker Desktop minikube container and terminal](screenshots/process/02-docker-desktop-containers-minikube.png)

---

## Day 6 — IBM Cloud Container Registry (Namespace + Push Image)

Namespace: **`harishtiwari1`** (Sydney `au-syd`, registry `au.icr.io`)  
Image: `au.icr.io/harishtiwari1/cloudprac:latest`

```powershell
# 1. Login to IBM Cloud and install Container Registry plugin
ibmcloud login
ibmcloud plugin install container-registry -r "IBM Cloud"

# 2. Set Sydney region and create/check namespace
ibmcloud cr region-set au-syd
ibmcloud cr region
ibmcloud cr namespace-add harishtiwari1
ibmcloud cr namespace-list

# 3. Login Docker to IBM Cloud Container Registry
ibmcloud cr login

# 4. Tag and push image to namespace
docker tag harishtiwari:latest au.icr.io/harishtiwari1/cloudprac:latest
docker push au.icr.io/harishtiwari1/cloudprac:latest

# 5. Verify
ibmcloud cr image-list
ibmcloud cr image-digests
```

**Screenshots:**

![IBM Cloud login and plugin install](screenshots/process/05-ibmcloud-login-cr-plugin.png)

![Namespace harishtiwari1 created](screenshots/process/06-namespace-harishtiwari1-created.png)

![IBM CR login and docker push success](screenshots/process/07-cr-login-push-success-terminal.png)

![Namespace images updated](screenshots/process/08-namespace-images-updated.png)

![IBM Cloud Container Registry console verified](screenshots/process/09-ibm-registry-console-verified.png)

---

## Day 7 — Postman API Testing (GET & POST)

Tested IBM Cloud IAM and Cloudant REST APIs using **Postman** (workspace `Harish's Workspace`, collection `My Collection`):
- **POST (`Post data`)** → get an IBM Cloud IAM access token using an API key.
- **GET (`Get data`)** → read Cloudant documents from database `harish_2004` using `Authorization: bearer <token>`.

### 1) POST request — Get IAM access token (`Post data`)

| Postman field | Value |
| --- | --- |
| Method | `POST` |
| URL | `https://iam.cloud.ibm.com/identity/token` |
| Body tab | `x-www-form-urlencoded` |
| Key `grant_type` | `urn:ibm:params:oauth:grant-type:apikey` |
| Key `apikey` | `{API_KEY}` (your IBM Cloud API key — hidden in screenshot) |

**Steps:** Select `POST` → paste URL → open **Body** → choose **x-www-form-urlencoded** → add `grant_type` and `apikey` rows → click **Send** → response **200 OK** returns JSON containing `access_token`.

Equivalent terminal command:

```powershell
curl.exe -X POST "https://iam.cloud.ibm.com/identity/token" -H "Content-Type: application/x-www-form-urlencoded" --data-urlencode "grant_type=urn:ibm:params:oauth:grant-type:apikey" --data-urlencode "apikey={API_KEY}"
```

![Postman POST IAM token request](screenshots/process/14-postman-post-iam-token.png)

### 2) GET request — Read Cloudant documents (`Get data`)

| Postman field | Value |
| --- | --- |
| Method | `GET` |
| URL | `{CLOUDANT_URL}/harish_2004/_all_docs?include_docs=true` (your Cloudant service URL — hidden in screenshot) |
| Headers tab | `Accept: application/json`, `Content-Type: application/x-www-form-urlencoded`, `Authorization: bearer {ACCESS_TOKEN}` |

**Steps:** Select `GET` → paste Cloudant `_all_docs` URL → open **Headers** → add `Authorization` = `bearer` + access token copied from POST response → click **Send** → response **200 OK** returns JSON with `"total_rows": 3` and `"rows"` (`key` and `value.rev`).

Equivalent terminal command:

```powershell
curl.exe -X GET -H "Accept: application/json" -H "Authorization: bearer {ACCESS_TOKEN}" "{CLOUDANT_URL}/harish_2004/_all_docs?include_docs=true"
```

![Postman GET Cloudant documents](screenshots/process/13-postman-get-cloudant.png)

> **Security note:** API key, bearer token, `access_token` JWT, and private service URL are **redacted (hidden)** in the screenshots above. Never publish real keys or tokens.

---

## Security Notes

- No API keys, passwords, tokens, or private endpoints are committed.
- Real credentials are entered only at runtime in the browser (Cloudant/Watson live mode) and are not stored in `localStorage` or code.
- `.gitignore` excludes `.env`, keys, logs and `node_modules`.

## Author

**Harish Tiwari** — B.Tech CSE (IBM Cloud Internship)  
GitHub: https://github.com/harishtiwari2005-sudo