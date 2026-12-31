/* Static data for IBM Cloud Work-Flow Station.
   No credentials are stored here. */
window.WORKFLOW_DATA = {
  profile: {
    name: "Harish Tiwari",
    course: "B.Tech (Computer Science and Engineering)",
    internship: "IBM Cloud",
    region: "au-syd",
    database: "harish_2004"
  },
  stats: [
    {
      label: "Internship Days",
      value: "7"
    },
    {
      label: "IBM Cloud Services",
      value: "4"
    },
    {
      label: "Database",
      value: "harish_2004"
    },
    {
      label: "Region",
      value: "au-syd"
    }
  ],
  journal: [
    {
      day: "Day 1",
      title: "Watson Speech to Text & Text to Speech",
      summary: "Provisioned two IBM Watson AI services in the Sydney region (au-syd) and called their REST APIs with curl using an API key and service URL.",
      services: [
        "Watson Speech to Text",
        "Watson Text to Speech"
      ],
      commands: [
        {
          name: "Speech to Text (audio → text)",
          description: "Sends a FLAC audio file to /v1/recognize and returns a JSON transcript with confidence scores.",
          code: "curl -X POST -u \"apikey:{API_KEY}\" \\\n  --header \"Content-Type: audio/flac\" \\\n  --data-binary \"@audio-file.flac\" \\\n  \"{SERVICE_URL}/v1/recognize\""
        },
        {
          name: "Text to Speech (text → audio)",
          description: "Sends JSON text to /v1/synthesize and saves the spoken response as a WAV file.",
          code: "curl -X POST -u \"apikey:{API_KEY}\" \\\n  --header \"Content-Type: application/json\" \\\n  --header \"Accept: audio/wav\" \\\n  --data \"{\\\"text\\\":\\\"hello world\\\"}\" \\\n  --output hello_world.wav \\\n  \"{SERVICE_URL}/v1/synthesize?voice=en-US_MichaelV3Voice\""
        }
      ]
    },
    {
      day: "Day 2",
      title: "IBM Cloudant (NoSQL Document Database)",
      summary: "Created a managed Cloudant instance, created the harish_2004 database, and stored a JSON document with profile and feedback fields.",
      services: [
        "IBM Cloudant"
      ],
      steps: [
        "Log in to the IBM Cloud console and open Catalog.",
        "Search for Cloudant, choose region au-syd and a plan (Lite is enough for learning), then Create.",
        "Click Launch Dashboard to open Cloudant.",
        "Open Databases → Create Database → name it harish_2004 (Non-partitioned).",
        "Open the database → Create Document → paste the JSON document → Create Document.",
        "View the document in All Documents or fetch it via /harish_2004/_all_docs?include_docs=true."
      ],
      commands: [
        {
          name: "Read all documents from harish_2004",
          description: "Returns Cloudant rows including _id, _rev and the full doc JSON.",
          code: "curl -X GET -u \"apikey:{API_KEY}\" \\\n  \"{CLOUDANT_URL}/harish_2004/_all_docs?include_docs=true\""
        }
      ]
    },
    {
      day: "Day 3",
      title: "Docker — Dockerfile, Image and Container (Terminal Process)",
      summary: "Went to the terminal in the Docprac project folder, checked Node.js and npm versions, installed Express, ran the app locally, created a Dockerfile, then generated a Docker image and ran a container on port 7000.",
      services: [
        "Node.js",
        "npm",
        "Express",
        "Docker",
        "Dockerfile"
      ],
      links: [
        {
          label: "Docker documentation",
          url: "https://docs.docker.com/get-started/"
        },
        {
          label: "Day 3 Docker code in this repo",
          url: "https://github.com/harishtiwari2005-sudo/work-flow-station/tree/main/docker-node-app"
        }
      ],
      steps: [
        "Open terminal and go to the project folder: cd C:\\Users\\Haris\\OneDrive\\Desktop\\Docprac",
        "Check Node.js version: node -v",
        "Check npm version: npm -v",
        "Install Express: npm install express",
        "Run the app locally to test: node app.js (open http://localhost:7000, then press Ctrl+C to stop)",
        "Install Docker package (npm): npm install docker",
        "Check Docker version: docker --version",
        "Create a Dockerfile (name exactly Dockerfile, no .txt extension) in the same folder.",
        "Generate (build) the Docker image from the Dockerfile.",
        "Generate (run) a container from the image with port mapping and verify."
      ],
      commands: [
        {
          name: "1. Check Node.js and npm version (terminal)",
          description: "Confirm Node.js and npm are installed before starting.",
          code: "node -v\nnpm -v"
        },
        {
          name: "2. Install Express",
          description: "Install Express dependency in the project folder.",
          code: "npm install express"
        },
        {
          name: "3. Run app locally",
          description: "Start the Node.js app and test in browser at http://localhost:7000 (Ctrl+C to stop).",
          code: "node app.js"
        },
        {
          name: "4. Install Docker package (npm)",
          description: "Install docker package in the project (as used in practice).",
          code: "npm install docker"
        },
        {
          name: "5. Check Docker version",
          description: "Confirm Docker is installed and running.",
          code: "docker --version"
        },
        {
          name: "6. Dockerfile (project file)",
          description: "Dockerfile used to build the image (FROM node:20, install dependencies, copy app, expose 7000, run node app.js).",
          code: "FROM node:20\n\nWORKDIR /app\n\nCOPY package*.json ./\n\nRUN npm install\n\nCOPY . .\n\nEXPOSE 7000\n\nCMD [\"node\", \"app.js\"]"
        },
        {
          name: "7. Generate Docker image (build command)",
          description: "Builds image harishtiwari:latest from the Dockerfile in the current folder (the dot is required).",
          code: "docker build -t harishtiwari:latest .\ndocker images"
        },
        {
          name: "8. Generate / run Docker container (run command)",
          description: "Creates and starts a container from the image with port mapping 7000:7000.",
          code: "docker run -d --name my-node-container -p 7000:7000 harishtiwari:latest\ndocker ps\ncurl.exe http://localhost:7000"
        }
      ],
      images: [
        {
          src: "screenshots/process/11-nodejs-npm-version-powershell-fix.png",
          caption: "Terminal: node -v and npm -v version check in PowerShell (Node.js and npm verified)."
        },
        {
          src: "screenshots/process/01-nodejs-npm-install-vscode.png",
          caption: "Terminal (VS Code): project folder with app.js and Dockerfile, npm install express completed (packages added)."
        },
        {
          src: "screenshots/process/12-docker-build-run-curl-verify.png",
          caption: "Terminal: docker build (image generated), docker images, docker run (container generated/running on port 7000), curl returns Hello docker and docker logs shows hi."
        }
      ]
    },
    {
      day: "Day 4",
      title: "Docker Hub — Create Repository and Push Image",
      summary: "Created a public Docker Hub repository (123harish/harish123), logged in, tagged the local image, pushed it to Docker Hub, and verified by pulling and checking the Tags page.",
      services: [
        "Docker Hub",
        "docker login",
        "docker tag",
        "docker push",
        "docker pull"
      ],
      links: [
        {
          label: "Docker Hub repo: 123harish/harish123",
          url: "https://hub.docker.com/r/123harish/harish123"
        },
        {
          label: "Docker Hub Tags page (latest)",
          url: "https://hub.docker.com/r/123harish/harish123/tags"
        }
      ],
      steps: [
        "Create a Docker Hub account / sign in at https://hub.docker.com.",
        "Create a new public repository: namespace 123harish, name harish123 (Repositories → Create repository).",
        "In terminal, log in to Docker Hub: docker login.",
        "Tag the local image with Docker Hub repo name: docker tag harishtiwari:latest 123harish/harish123:latest.",
        "Push the image to Docker Hub: docker push 123harish/harish123:latest.",
        "Pull the image back to verify: docker pull 123harish/harish123:latest.",
        "Open Docker Hub → repository → Tags page and confirm the latest tag is visible."
      ],
      commands: [
        {
          name: "1. Docker Hub login",
          description: "Authenticate terminal with Docker Hub account.",
          code: "docker login"
        },
        {
          name: "2. Tag local image for Docker Hub repo",
          description: "Gives the local image a Docker Hub repository name (local image name first, repo name second).",
          code: "docker tag harishtiwari:latest 123harish/harish123:latest"
        },
        {
          name: "3. Push image to Docker Hub repository",
          description: "Uploads the image to Docker Hub repo 123harish/harish123.",
          code: "docker push 123harish/harish123:latest"
        },
        {
          name: "4. Pull image from Docker Hub (verify)",
          description: "Downloads/checks the image from Docker Hub to confirm push worked.",
          code: "docker pull 123harish/harish123:latest"
        }
      ],
      images: [
        {
          src: "screenshots/process/03-docker-hub-tag-push-pull-terminal.png",
          caption: "Terminal: docker images, docker tag, docker push to 123harish/harish123, and docker pull verification."
        },
        {
          src: "screenshots/process/04-docker-hub-tags-latest-live.png",
          caption: "Docker Hub website: repository 123harish/harish123 Tags page showing latest tag (linux/amd64)."
        }
      ]
    },
    {
      day: "Day 5",
      title: "Minikube — Local Kubernetes Cluster (All Commands)",
      summary: "Started a local Kubernetes cluster using Minikube with Docker driver and verified it with kubectl commands (status, nodes, namespaces, pods).",
      services: [
        "Minikube",
        "Kubernetes",
        "kubectl",
        "Docker driver"
      ],
      links: [
        {
          label: "Minikube start docs",
          url: "https://minikube.sigs.k8s.io/docs/start/"
        },
        {
          label: "kubectl reference",
          url: "https://kubernetes.io/docs/reference/kubectl/"
        }
      ],
      steps: [
        "Make sure Docker Desktop is running.",
        "Start Minikube cluster: minikube start.",
        "Check Minikube version and status.",
        "Check Minikube profile and IP.",
        "Check kubectl context is minikube.",
        "Check nodes, namespaces and all pods."
      ],
      commands: [
        {
          name: "1. Start Minikube",
          description: "Starts local Kubernetes cluster using Docker driver.",
          code: "minikube start"
        },
        {
          name: "2. Check Minikube version, status and profile",
          description: "Shows Minikube version, running status and profile details.",
          code: "minikube version\nminikube status\nminikube profile list\nminikube ip"
        },
        {
          name: "3. kubectl context and cluster info",
          description: "Confirms kubectl is connected to minikube cluster.",
          code: "kubectl config current-context\nkubectl config use-context minikube\nkubectl cluster-info"
        },
        {
          name: "4. Check nodes, namespaces and pods",
          description: "Shows node status, namespaces and all running system pods.",
          code: "kubectl get nodes -o wide\nkubectl get namespaces\nkubectl get pods -A"
        },
        {
          name: "5. Stop Minikube (when done)",
          description: "Stops the local Minikube cluster.",
          code: "minikube stop"
        }
      ],
      images: [
        {
          src: "screenshots/process/10-minikube-status-kubectl-nodes-pods.png",
          caption: "Terminal: minikube version/status/profile, kubectl get nodes -o wide, kubectl get pods -A and minikube ip (verified)."
        },
        {
          src: "screenshots/process/02-docker-desktop-containers-minikube.png",
          caption: "Docker Desktop showing the running minikube container with minikube status and kubectl version in terminal."
        }
      ]
    },
    {
      day: "Day 6",
      title: "IBM Cloud Container Registry — Namespace and Image Push",
      summary: "Created IBM Cloud Container Registry namespace harishtiwari1 (Sydney, au-syd / au.icr.io), logged Docker into IBM registry, tagged the image, pushed it to the namespace, and verified it in CLI and console.",
      services: [
        "IBM Cloud CLI",
        "IBM Cloud Container Registry",
        "Namespace harishtiwari1",
        "Docker"
      ],
      links: [
        {
          label: "IBM Cloud Container Registry namespaces",
          url: "https://cloud.ibm.com/containers/registry/namespaces"
        },
        {
          label: "Companion journal repo (harish-cloud-computing)",
          url: "https://github.com/harishtiwari2005-sudo/harish-cloud-computing"
        }
      ],
      steps: [
        "Login to IBM Cloud CLI (select region au-syd / Sydney).",
        "Install Container Registry plugin (one time).",
        "Set registry region to Sydney (au-syd) and check region/host (au.icr.io).",
        "Create namespace harishtiwari1 (CLI or console: Containers → Container Registry → Namespaces → Create).",
        "Login Docker to IBM Cloud Container Registry: ibmcloud cr login.",
        "Tag local image for IBM registry namespace path.",
        "Push image to IBM Cloud Container Registry namespace.",
        "Verify image using CLI and IBM Cloud console."
      ],
      commands: [
        {
          name: "1. IBM Cloud login and Container Registry plugin",
          description: "Login to IBM Cloud and install the Container Registry plugin.",
          code: "ibmcloud login\nibmcloud plugin install container-registry -r \"IBM Cloud\""
        },
        {
          name: "2. Set Sydney region and create/check namespace",
          description: "Target Sydney registry (au.icr.io) and create namespace harishtiwari1.",
          code: "ibmcloud cr region-set au-syd\nibmcloud cr region\nibmcloud cr namespace-add harishtiwari1\nibmcloud cr namespace-list"
        },
        {
          name: "3. Login Docker to IBM Cloud Container Registry",
          description: "Required before pushing image to au.icr.io (fixes Authorization required error).",
          code: "ibmcloud cr login"
        },
        {
          name: "4. Tag image for IBM namespace and push",
          description: "Tags local image to au.icr.io/harishtiwari1/cloudprac:latest and pushes it.",
          code: "docker tag harishtiwari:latest au.icr.io/harishtiwari1/cloudprac:latest\ndocker push au.icr.io/harishtiwari1/cloudprac:latest"
        },
        {
          name: "5. Verify image in IBM Cloud Container Registry",
          description: "Lists images stored in the namespace.",
          code: "ibmcloud cr image-list\nibmcloud cr image-digests"
        }
      ],
      images: [
        {
          src: "screenshots/process/05-ibmcloud-login-cr-plugin.png",
          caption: "Terminal: ibmcloud login (au-syd Sydney selected) and container-registry plugin install."
        },
        {
          src: "screenshots/process/06-namespace-harishtiwari1-created.png",
          caption: "IBM Cloud console: namespace harishtiwari1 created in Sydney."
        },
        {
          src: "screenshots/process/07-cr-login-push-success-terminal.png",
          caption: "Terminal: ibmcloud cr login and successful docker push to au.icr.io/harishtiwari1/cloudprac:latest."
        },
        {
          src: "screenshots/process/08-namespace-images-updated.png",
          caption: "IBM Cloud console: namespace harishtiwari1 showing repository/image count after push."
        },
        {
          src: "screenshots/process/09-ibm-registry-console-verified.png",
          caption: "IBM Cloud Container Registry console: image au.icr.io/harishtiwari1/cloudprac verified in namespace harishtiwari1."
        }
      ]
    },
    {
      day: "Day 7",
      title: "Postman API Testing - GET and POST Requests",
      summary: "Tested IBM Cloud IAM and Cloudant REST APIs in Postman: sent a POST request to get an IBM Cloud IAM access token, then sent a GET request with Authorization Bearer header to read documents from Cloudant database harish_2004.",
      services: [
        "Postman",
        "IBM Cloud IAM",
        "IBM Cloudant",
        "REST API"
      ],
      links: [
        {
          label: "Postman download",
          url: "https://www.postman.com/downloads/"
        },
        {
          label: "IBM Cloud IAM token API docs",
          url: "https://cloud.ibm.com/apidocs/iam-identity-token-api"
        },
        {
          label: "Cloudant API docs",
          url: "https://cloud.ibm.com/apidocs/cloudant"
        }
      ],
      steps: [
        "Open Postman, open Workspace -> My Collection, and keep two requests ready: Post data and Get data.",
        "POST (get access token): set method to POST and enter URL https://iam.cloud.ibm.com/identity/token",
        "In Postman open Body tab -> choose x-www-form-urlencoded -> add keys: grant_type = urn:ibm:params:oauth:grant-type:apikey and apikey = your IBM Cloud API key.",
        "Click Send -> response is 200 OK with JSON containing access_token (copy the access_token value).",
        "GET (read Cloudant data): open Get data tab -> set method to GET and enter {CLOUDANT_URL}/harish_2004/_all_docs?include_docs=true",
        "In Headers tab set Authorization = bearer {ACCESS_TOKEN} (paste token from POST response) and Accept = application/json.",
        "Click Send -> response is 200 OK showing total_rows (3) and rows array with document keys and value.rev.",
        "Security: API key and access_token values are hidden (redacted) in the screenshots - never publish real keys or tokens."
      ],
      commands: [
        {
          name: "1. POST request (Postman fields - get IAM access token)",
          description: "In Postman: Method POST, URL below, Body -> x-www-form-urlencoded with grant_type and apikey keys.",
          code: "Method: POST\nURL: https://iam.cloud.ibm.com/identity/token\nBody (x-www-form-urlencoded):\n  grant_type = urn:ibm:params:oauth:grant-type:apikey\n  apikey     = {API_KEY}"
        },
        {
          name: "2. Same POST via terminal (curl)",
          description: "Equivalent terminal command to fetch IAM access token (replace {API_KEY} locally only).",
          code: "curl.exe -X POST \"https://iam.cloud.ibm.com/identity/token\" -H \"Content-Type: application/x-www-form-urlencoded\" --data-urlencode \"grant_type=urn:ibm:params:oauth:grant-type:apikey\" --data-urlencode \"apikey={API_KEY}\""
        },
        {
          name: "3. GET request (Postman fields - read Cloudant documents)",
          description: "In Postman: Method GET, URL below, Headers -> Authorization bearer token and Accept header.",
          code: "Method: GET\nURL: {CLOUDANT_URL}/harish_2004/_all_docs?include_docs=true\nHeaders:\n  Accept        = application/json\n  Authorization = bearer {ACCESS_TOKEN}"
        },
        {
          name: "4. Same GET via terminal (curl)",
          description: "Equivalent terminal command to read all documents from harish_2004 using Bearer access token.",
          code: "curl.exe -X GET -H \"Accept: application/json\" -H \"Authorization: bearer {ACCESS_TOKEN}\" \"{CLOUDANT_URL}/harish_2004/_all_docs?include_docs=true\""
        }
      ],
      images: [
        {
          src: "screenshots/process/14-postman-post-iam-token.png",
          caption: "Postman POST (Post data): https://iam.cloud.ibm.com/identity/token with grant_type and apikey body fields -> 200 OK returning access_token (API key and JWT redacted)."
        },
        {
          src: "screenshots/process/13-postman-get-cloudant.png",
          caption: "Postman GET (Get data): Authorization bearer header set -> 200 OK returning Cloudant JSON with total_rows: 3 and document rows (endpoint and bearer token redacted)."
        }
      ]
    }
  ],
  sampleDocument: {
    _id: "1f1b6539702cf26e90fd8adf0bdce197",
    _rev: "2-bfd5d9f4f5eadbb55545279fa127062d",
    id: "harish001",
    name: "Harish_Tiwari",
    department: "b_tech_cse",
    email: "harishtiwari2005@gmail.com",
    subject: "dbms",
    location: "prayagraj",
    "lecture_response": "good",
    "lab_response": "Excellent"
  },
  takeaways: [
    "IBM Cloud credentials (API keys, URLs) must never be hard-coded or committed to public repos.",
    "Cloudant stores JSON documents and manages revisions using _id and _rev fields.",
    "Watson Text to Speech and Speech to Text can be called with simple authenticated HTTP requests.",
    "A static app can be useful both for learning documentation and for safe offline demos.",
    "A Docker image is the packaged template; a container is the running instance created from that image.",
    "Docker Hub stores pushed images (not running containers), and images can be tagged for Docker Hub or IBM Cloud Container Registry."
  ],
  securityNotes: [
    "This project stores no secrets in code. All credential fields are entered by the user at runtime.",
    "Use placeholders like {API_KEY} and {SERVICE_URL} in documentation and scripts.",
    "Do not publish real API keys in screenshots, commits, or issue trackers.",
    "If a key is exposed, rotate it immediately from the IBM Cloud dashboard."
  ]
};
