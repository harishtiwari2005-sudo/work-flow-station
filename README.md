# IBM Cloud Work-Flow Station

An interactive, **dependency-free** web app built for my IBM Cloud internship workflow.

**Author:** Harish Tiwari  
**Course:** B.Tech (Computer Science and Engineering)  
**Internship:** IBM Cloud  
**Focus:** Watson AI (Speech to Text, Text to Speech) & IBM Cloudant NoSQL

---

## Features

- **Overview** — internship stats, key takeaways and security notes.
- **Learning Journal** — Day 1 (Watson Speech to Text / Text to Speech) and Day 2 (IBM Cloudant), including step-by-step setup and copyable `curl` commands.
- **Cloudant Document Explorer** — works offline with the sample `harish_2004` document: view, search, add, edit, delete, reset and export documents as JSON (saved in browser `localStorage`). Optionally connect to your **live IBM Cloudant** database with your URL + API key entered at runtime.
- **Watson Voice Lab** — instant browser text-to-speech demo, plus an optional live call to IBM Watson Text to Speech using your own credentials.
- **Self-Check** — built-in checks that verify data loading, JSON validity, rendering, search and state restoration.

---

## How to run (properly working, no install needed)

### Option 1 — Open directly
Double-click `index.html` in any modern browser (Chrome, Edge, Firefox). Everything works offline in demo mode.

### Option 2 — Local web server (recommended for live API calls)
From this folder in PowerShell:

```powershell
python -m http.server 8000
```

Then open: http://localhost:8000

Or with Node.js:

```powershell
npx serve .
```

### Option 3 — GitHub Pages
Enable **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**, then visit:
`https://harishtiwari2005-sudo.github.io/work-flow-station/`

---

## Project structure

```text
work-flow-station/
├── index.html                 # Single-page app UI
├── styles.css                 # Responsive styling
├── app.js                     # Tabs, journal, CRUD, search, export, API calls, self-tests
├── data.js                    # Static journal content, commands and sample document
├── data/sample-document.json  # Standalone copy of the harish_2004 sample document
├── .gitignore
└── README.md
```

---

## Sample Cloudant document (`harish_2004`)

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

## Connecting your own IBM Cloud services (optional)

In the **Cloudant Explorer** or **Watson Voice Lab**, expand the connect panel and enter your service URL and IAM API key.

- Credentials stay **in browser memory only** — they are never written to `localStorage`, git, or GitHub.
- Requests go directly from your browser to your IBM Cloud service using basic auth (`apikey:<API_KEY>`).
- If your browser blocks the request (CORS), use the documented `curl` commands in the Learning Journal instead.

### Example cURL commands (replace placeholders)

```bash
# Cloudant: read all documents
curl -X GET -u "apikey:{API_KEY}" \
  "{CLOUDANT_URL}/harish_2004/_all_docs?include_docs=true"

# Watson Text to Speech
curl -X POST -u "apikey:{API_KEY}" \
  --header "Content-Type: application/json" \
  --header "Accept: audio/wav" \
  --data "{\"text\":\"hello world\"}" \
  --output hello_world.wav \
  "{SERVICE_URL}/v1/synthesize?voice=en-US_MichaelV3Voice"
```

---

## Security

- Never commit real API keys, passwords or service credentials to GitHub.
- Placeholders (`{API_KEY}`, `{SERVICE_URL}`, `{CLOUDANT_URL}`) are used everywhere in this repo.
- Rotate your API key in the IBM Cloud dashboard if it is ever exposed.

---

## Author

**Harish Tiwari** — B.Tech CSE | IBM Cloud Internship
