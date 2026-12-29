/* Complete Docker Guide data for the Docker Guide tab on the website.
   No API keys or secrets are stored here. */
window.WORKFLOW_DATA = window.WORKFLOW_DATA || {};
window.WORKFLOW_DATA.dockerGuide = {
  title: "Docker Complete Practical Guide",
  summary: "Everything on one page: fix npm -v errors on any PC, create a Docker image and run a container with your own hands, push to Docker Hub (123harish/harish123), run a local Kubernetes cluster with Minikube, and create namespace harishtiwari1 to push into IBM Cloud Container Registry. Every command block has a Copy button and real screenshots.",
  flow: [
    "app.js + Dockerfile",
    "docker build",
    "IMAGE (harishtiwari:latest)",
    "docker run -p 7000:7000",
    "CONTAINER (localhost:7000)"
  ],
  introTable: {
    columns: ["Term", "Simple meaning", "Real example from my setup"],
    rows: [
      ["Dockerfile", "Recipe / blueprint with step-by-step build instructions", "FROM node:20 ... CMD [\"node\", \"app.js\"]"],
      ["Image", "Packaged, read-only template (OS + Node runtime + dependencies + app code)", "harishtiwari:latest (image ID 0dd01e3c1ad8)"],
      ["Container", "A running instance of an image on a computer", "my-node-container listening on port 7000"]
    ]
  },
  notes: [
    { type: "info", text: "Golden rule: docker push uploads an IMAGE to a registry, never a running container. And docker tag only adds a new name (alias) to the SAME image ID — it does not copy 1.59 GB on your disk." },
    { type: "warn", text: "Changed your code? docker restart does NOT load new app.js code because old code is frozen inside the image. Rebuild with docker build and create a fresh container with docker run." },
    { type: "info", text: "Verified on my machine (Docker 29.10.2): local image harishtiwari:latest, Docker Hub 123harish/harish123:latest and IBM Cloud au.icr.io/harishtiwari1/cloudprac:latest all share the exact same IMAGE ID 0dd01e3c1ad8. 'docker images' shows DISK USAGE 1.59GB and CONTENT SIZE 401MB (uncompressed), while Docker Hub Tags page shows compressed size 382 MB." }
  ],
  parts: [
    {
      id: "dg-npm",
      tag: "Step 0 · Prerequisite",
      title: "Node.js & npm Setup — Why npm -v Errors and How to Fix It (Any PC)",
      summary: "We use npm to install Express locally and Docker runs npm install inside the image. On a new PC (like a friend's laptop) npm -v usually fails for one of 4 reasons. Match the exact red error text to its fix below.",
      services: ["Node.js (v26.15.1 on my PC)", "npm 11.21.3", "PowerShell", "PATH & Execution Policy"],
      links: [
        { label: "Download Node.js LTS (official)", url: "https://nodejs.org/en/download" },
        { label: "Microsoft: about_Execution_Policies", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies" }
      ],
      notes: [
        { type: "info", text: "npm -v needs NO internet — it only reads a local version number. If npm -v itself fails, it is a PATH, installation, or PowerShell policy issue." },
        { type: "warn", text: "Use -Scope CurrentUser (not LocalMachine): it needs NO Administrator rights and affects only your own Windows user account." }
      ],
      tables: [
        {
          title: "Match the error message -> exact fix",
          columns: ["Error message you see", "Cause", "What to do"],
          rows: [
            [
              "npm : File C:\\Program Files\\nodejs\\npm.ps1 cannot be loaded because running scripts is disabled on this system.",
              "PowerShell ExecutionPolicy is Restricted, so it blocks npm.ps1 (while node -v works because node.exe is an .exe program).",
              "Run: Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser and press Y. Instant alternative with NO setting change: npm.cmd -v (or npm.cmd install express)."
            ],
            [
              "'npm' is not recognized... / The term 'npm' is not recognized...",
              "Node.js not installed, C:\\Program Files\\nodejs missing from PATH, or old PowerShell / VS Code windows still open.",
              "1) Close ALL PowerShell, CMD and VS Code windows and open a NEW PowerShell. 2) Run Test-Path \"C:\\Program Files\\nodejs\\npm.cmd\": if True, fix User PATH (block 3 below); if False, install Node.js LTS from nodejs.org with 'Add to PATH' ticked and restart."
            ],
            [
              "'node' is not recognized (both node -v and npm -v fail)",
              "Node.js itself is not installed or its install is incomplete/corrupted.",
              "Install Node.js LTS (.msi) from nodejs.org. If Node.js already appears in Settings > Apps, uninstall it first, then install fresh and restart the PC."
            ],
            [
              "npm works in normal PowerShell, fails inside VS Code terminal",
              "VS Code was launched before Node.js was installed, so its terminal inherited the old PATH.",
              "Close VS Code completely (all windows) and reopen it — do not just click '+' for a new terminal."
            ]
          ]
        }
      ],
      steps: [
        "Run the 5 read-only diagnostic commands below — they change nothing on the PC and tell you exactly which case you have.",
        "If npm.ps1 error appears: run the RemoteSigned CurrentUser command (block 2), type Y, and verify npm -v (or use npm.cmd -v immediately).",
        "If 'npm is not recognized': restart all terminals first; if still failing, run Test-Path and follow the table above.",
        "Once npm -v prints a version number, continue to Part 1."
      ],
      codeBlocks: [
        {
          name: "1. Diagnose npm on ANY PC (read-only)",
          lang: "PowerShell",
          description: "Safe checks — none of these commands modify your system settings.",
          code: "node -v\nnpm -v\nnpm.cmd -v\nGet-ExecutionPolicy\nTest-Path \"C:\\Program Files\\nodejs\\npm.cmd\""
        },
        {
          name: "2. Permanent fix for npm.ps1 policy error (recommended)",
          lang: "PowerShell",
          description: "Run once in PowerShell, type Y to confirm, then check npm -v. Works without Administrator rights.",
          code: "Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser\nnpm -v"
        },
        {
          name: "3. Fix PATH when npm exists at C:\\Program Files\\nodejs",
          lang: "PowerShell",
          description: "Only needed if Test-Path returned True but npm is 'not recognized'. Open a NEW PowerShell window after running this.",
          code: "[Environment]::SetEnvironmentVariable(\"Path\", [Environment]::GetEnvironmentVariable(\"Path\",\"User\") + \";C:\\Program Files\\nodejs\", \"User\")"
        }
      ],
      images: [
        { src: "screenshots/process/11-nodejs-npm-version-powershell-fix.png", caption: "Real capture on my PC (policy left unchanged): node -v prints v26.15.1, npm -v is blocked by Restricted policy on npm.ps1, while npm.cmd -v prints 11.21.3. Bottom green box shows the exact fix command." }
      ]
    },
    {
      id: "dg-part-1",
      tag: "Part 1 · Docker Image & Container",
      title: "How to Create a Docker Image and Run a Container (Complete Process)",
      summary: "We package a Node.js + Express app ('Hello docker' on port 7000) into a Docker image using a Dockerfile, then start a container from it with port mapping and verify it in the browser. Full source is also in docker-node-app/ in this repo.",
      services: ["Docker Engine", "Docker Desktop", "Dockerfile", "node:20 base image", "Express"],
      links: [
        { label: "Official Docker Get Started", url: "https://docs.docker.com/get-started/" },
        { label: "Runnable code in this repo (docker-node-app)", url: "https://github.com/harishtiwari2005-sudo/work-flow-station/tree/main/docker-node-app" }
      ],
      notes: [
        { type: "info", text: "EXPOSE 7000 in a Dockerfile only DOCUMENTS the port — it does not publish it. You must pass -p 7000:7000 in docker run or the browser will not reach localhost:7000." },
        { type: "warn", text: "Starting a container without Docker Desktop running fails with 'cannot connect to the Docker daemon'. Open Docker Desktop first and wait ~30 seconds." }
      ],
      tables: [
        {
          title: "Dockerfile line-by-line meaning",
          columns: ["Instruction", "What it does inside the image"],
          rows: [
            ["FROM node:20", "Starts from the official Linux image that already has Node.js 20 installed"],
            ["WORKDIR /app", "Creates and switches to /app folder inside the container"],
            ["COPY package*.json ./", "Copies package.json + package-lock.json FIRST so Docker caches the dependency layer"],
            ["RUN npm install", "Installs express INSIDE the image during build (separate from your PC's node_modules)"],
            ["COPY . .", "Copies your app source (app.js) into /app"],
            ["EXPOSE 7000", "Documents that the app listens on container port 7000"],
            ["CMD [\"node\", \"app.js\"]", "Command executed automatically when a container starts"]
          ]
        },
        {
          title: "docker run flags explained",
          columns: ["Flag / part", "Meaning"],
          rows: [
            ["-d", "Detached mode — runs container in background and returns your terminal"],
            ["--name my-node-container", "Readable name for the container so you can stop/start/log by name"],
            ["-p 7000:7000", "Left = YOUR PC port (host), Right = CONTAINER port. Maps host:7000 -> container:7000"],
            ["-p 8000:7000", "Use when port 7000 on your PC is already busy — then open localhost:8000"],
            ["--rm", "Automatically deletes the container as soon as it stops"],
            ["-it", "Interactive terminal (used with images like ubuntu to open a shell)"],
            ["harishtiwari:latest (last)", "Name:tag of the existing local IMAGE to create the container from"]
          ]
        },
        {
          title: "Managing and cleaning up containers",
          columns: ["Command", "What it does"],
          rows: [
            ["docker ps / docker ps -a", "List running containers / all containers including exited ones"],
            ["docker stop <name>", "Stops container gracefully (not deleted)"],
            ["docker start <name>", "Starts an existing stopped container again"],
            ["docker restart <name>", "Stops and starts it (still uses old image code!)"],
            ["docker logs -f <name>", "Shows live container logs (Ctrl+C to exit log view)"],
            ["docker exec -it <name> sh", "Opens a shell INSIDE the running container (type exit to leave)"],
            ["docker rm <name>", "Deletes a STOPPED container (fails if still running)"],
            ["docker rm -f <name>", "Force-stops AND deletes a container"],
            ["docker rmi <image>", "Deletes a local IMAGE (only after removing containers using it)"]
          ]
        }
      ],
      steps: [
        "Open Docker Desktop and confirm in PowerShell: docker --version and docker info both succeed.",
        "Go to your project folder: cd C:\\Users\\Haris\\OneDrive\\Desktop\\Docprac (folder must contain app.js and Dockerfile).",
        "Install Express locally with npm install express (or npm install if package.json exists) and test the app locally first with node app.js.",
        "Open http://localhost:7000 in your browser — confirm it says 'Hello docker' — then press Ctrl+C in PowerShell to stop the local Node process (so port 7000 is free for Docker!).",
        "Create Dockerfile (exact name, NO .txt extension) and .dockerignore in the same folder.",
        "Build the IMAGE: docker build -t harishtiwari:latest . (note the dot at the end = current folder build context). Confirm with docker images.",
        "Create and run a CONTAINER: docker run -d --name my-node-container -p 7000:7000 harishtiwari:latest",
        "Verify: docker ps (Up status + 0.0.0.0:7000->7000/tcp), curl.exe http://localhost:7000 (Hello docker), docker logs my-node-container (hi)."
      ],
      codeBlocks: [
        {
          name: "app.js (Express server)",
          lang: "JavaScript",
          description: "Returns 'Hello docker' on port 7000. Place in project root.",
          code: "const express = require('express');\nconst app = express();\napp.get('/', (req, res) => {\n  res.send('Hello docker');\n});\napp.listen(7000, () => {\n  console.log('hi');\n});"
        },
        {
          name: "package.json",
          lang: "JSON",
          description: "Or generate with: npm init -y  then  npm install express",
          code: "{\n  \"dependencies\": {\n    \"express\": \"^5.3.0\"\n  }\n}"
        },
        {
          name: "Dockerfile (exact name, no .txt)",
          lang: "Dockerfile",
          description: "Recipe used by docker build.",
          code: "FROM node:20\n\nWORKDIR /app\n\nCOPY package*.json ./\n\nRUN npm install\n\nCOPY . .\n\nEXPOSE 7000\n\nCMD [\"node\", \"app.js\"]"
        },
        {
          name: ".dockerignore",
          lang: "Text",
          description: "Keeps local node_modules and secret .env files out of the build context.",
          code: "node_modules\nnpm-debug.log\n.git\n.env\n.env.*"
        },
        {
          name: "1. Local test before Docker (PowerShell)",
          lang: "PowerShell",
          description: "Run from C:\\Users\\Haris\\OneDrive\\Desktop\\Docprac — Ctrl+C stops the server.",
          code: "cd C:\\Users\\Haris\\OneDrive\\Desktop\\Docprac\nnpm install express\nnode app.js\n# Browser -> http://localhost:7000 -> 'Hello docker', then Ctrl+C"
        },
        {
          name: "2. Build IMAGE and run CONTAINER (PowerShell)",
          lang: "PowerShell",
          description: "The complete build -> run -> verify sequence.",
          code: "docker build -t harishtiwari:latest .\ndocker images\n\ndocker run -d --name my-node-container -p 7000:7000 harishtiwari:latest\ndocker ps\ncurl.exe http://localhost:7000\ndocker logs my-node-container"
        },
        {
          name: "3. Rebuild after editing app.js (important!)",
          lang: "PowerShell",
          description: "Use this whenever you change your app code — docker restart alone will not pick it up.",
          code: "docker rm -f my-node-container\ndocker build -t harishtiwari:latest .\ndocker run -d --name my-node-container -p 7000:7000 harishtiwari:latest"
        }
      ],
      images: [
        { src: "screenshots/process/01-nodejs-npm-install-vscode.png", caption: "Day 3 VS Code session: app.js and Dockerfile in the Docprac folder with npm install express ('added 65 packages')." },
        { src: "screenshots/process/12-docker-build-run-curl-verify.png", caption: "LIVE verified run on my PC: docker build (layers CACHED, naming to docker.io/library/harish-guide-demo latest done), docker images, docker run -p 7000:7000, container Up with 0.0.0.0:7000->7000/tcp, curl returning 'Hello docker' and docker logs showing 'hi'. Temporary demo container and image were removed right after." }
      ]
    },
    {
      id: "dg-part-2",
      tag: "Part 2 · Docker Hub Process",
      title: "Docker Hub Repository Process — Create Repo, Tag, Push & Pull",
      summary: "Upload your local Docker image to Docker Hub so it is stored in the cloud and anyone can pull and run it. My public repository is 123harish/harish123.",
      services: ["Docker Hub", "docker login", "docker tag", "docker push", "docker pull"],
      links: [
        { label: "My Docker Hub repo: 123harish/harish123", url: "https://hub.docker.com/r/123harish/harish123" },
        { label: "Docker Hub Tags page (live)", url: "https://hub.docker.com/r/123harish/harish123/tags" }
      ],
      notes: [
        { type: "warn", text: "Tag order matters: docker tag <EXISTING_LOCAL_IMAGE:TAG> <DOCKERHUB_USERNAME>/<REPO>:<TAG>. Reversing them gave me my real error: No such image: 123harish/harish123:latest." },
        { type: "info", text: "docker login only logs you into Docker Hub. It does NOT log you into IBM Cloud Container Registry — that needs ibmcloud cr login (Part 4)." }
      ],
      tables: [
        {
          title: "Verified Docker Hub results from my run",
          columns: ["Check", "Verified value"],
          rows: [
            ["Repository", "123harish/harish123 (namespace 123harish, repo harish123, Public)"],
            ["Push result", "latest: digest: sha256:0dd01e3c1ad8d848533d7f8856074bd32366aec2e306a4d8cd8a641f2e82db63 size: 856"],
            ["Pull verification", "Status: Image is up to date for 123harish/harish123:latest (same digest)"],
            ["Tags page entry", "Tag 'latest', OS/Arch linux/amd64, compressed size 382 MB, digest 4524c55a4687"],
            ["Version tags tip", "You can push extra tags anytime, e.g. docker tag harishtiwari:latest 123harish/harish123:v1 && docker push 123harish/harish123:v1"]
          ]
        }
      ],
      steps: [
        "Sign in at https://hub.docker.com (create a free account if you don't have one).",
        "Go to Repositories -> Create repository: Namespace = your Docker Hub username (mine is 123harish), Repository Name = harish123, Visibility = Public -> click Create.",
        "Leave the new repository empty for the first push. In PowerShell run docker login and complete authentication.",
        "Tag your local image with the correct order: docker tag harishtiwari:latest 123harish/harish123:latest",
        "Push the IMAGE: docker push 123harish/harish123:latest — watch layers upload until digest is printed.",
        "Verify by pulling it back: docker pull 123harish/harish123:latest (should say 'Image is up to date').",
        "On the Docker Hub website open 123harish/harish123 -> Tags tab: confirm 'latest' appears for linux/amd64."
      ],
      codeBlocks: [
        {
          name: "Docker Hub tag, push and pull (PowerShell)",
          lang: "PowerShell",
          description: "Replace 123harish/harish123 with your own username/repo if practising on another account.",
          code: "docker login\ndocker tag harishtiwari:latest 123harish/harish123:latest\ndocker push 123harish/harish123:latest\ndocker pull 123harish/harish123:latest"
        },
        {
          name: "Run my public Docker Hub image on ANY PC",
          lang: "PowerShell",
          description: "No source code or build needed — pulls straight from Docker Hub.",
          code: "docker pull 123harish/harish123:latest\ndocker run -d --name harish-from-hub -p 7000:7000 123harish/harish123:latest\ncurl.exe http://localhost:7000"
        }
      ],
      images: [
        { src: "screenshots/process/03-docker-hub-tag-push-pull-terminal.png", caption: "Real terminal session showing docker images (all 3 tags on same image ID), the reversed tag-order error, correct docker tag, successful push and pull." },
        { src: "screenshots/process/04-docker-hub-tags-latest-live.png", caption: "Docker Hub website Tags page for 123harish/harish123 proving 'latest' is live (linux/amd64, 382 MB compressed, digest 4524c55a4687)." }
      ]
    },
    {
      id: "dg-part-3",
      tag: "Part 3 · Minikube Process",
      title: "Minikube Process — Local Kubernetes Cluster Using Docker",
      summary: "Minikube runs a real single-node Kubernetes cluster on your computer with Docker as the driver. Here is how to start it and verify nodes, namespaces and system pods with kubectl — verified live on my PC.",
      services: ["Minikube v1.39.0", "Kubernetes v1.37.0", "kubectl", "Docker driver", "containerd"],
      links: [
        { label: "Minikube official start docs", url: "https://minikube.sigs.k8s.io/docs/start/" },
        { label: "kubectl command reference", url: "https://kubernetes.io/docs/reference/kubectl/" }
      ],
      notes: [
        { type: "info", text: "Prerequisite: Docker Desktop must be running BEFORE minikube start, because Minikube runs Kubernetes inside a Docker container named 'minikube' (base image gcr.io/k8s-minikube/kicbase)." },
        { type: "warn", text: "Two different meanings of 'namespace': Kubernetes namespace (like kube-system) separates pods/services inside a cluster. IBM Container Registry namespace (like harishtiwari1 in Part 4) is only a folder-like name in a registry image URL." }
      ],
      tables: [
        {
          title: "Verified Minikube environment on my PC (checked live)",
          columns: ["Item", "Verified value"],
          rows: [
            ["Minikube version / path", "v1.39.0 at C:\\Program Files\\Kubernetes\\Minikube\\minikube.exe"],
            ["Driver / runtime", "docker / containerd (minikube container runs inside Docker Desktop)"],
            ["Kubernetes version", "v1.37.0"],
            ["minikube status", "host: Running, kubelet: Running, apiserver: Running, kubeconfig: Configured"],
            ["kubectl context", "minikube (kubectl config current-context)"],
            ["Node (get nodes -o wide)", "Name minikube, STATUS Ready, ROLES control-plane, IP 192.168.49.2, OS Debian GNU/Linux 12 (bookworm)"],
            ["System pods (get pods -A)", "9 pods in kube-system namespace, all Running (coredns x2, etcd, kindnet, apiserver, controller-manager, proxy, scheduler, storage-provisioner)"]
          ]
        }
      ],
      steps: [
        "Make sure Docker Desktop is running, then run minikube start (first time pulls the kicbase image, takes a few minutes).",
        "Check health with minikube status and version with minikube version; check profile details with minikube profile list.",
        "Run minikube ip to get the cluster IP (192.168.49.2 on my machine).",
        "Point kubectl to Minikube: kubectl config current-context (should say minikube; otherwise run kubectl config use-context minikube).",
        "Run kubectl get nodes -o wide — STATUS must be Ready and ROLES control-plane.",
        "Run kubectl get namespaces to see default, kube-system, kube-public, kube-node-lease, then kubectl get pods -A (-A means all namespaces) to see all Running system pods.",
        "When finished studying, pause with minikube stop and resume later with minikube start (your cluster data stays saved)."
      ],
      codeBlocks: [
        {
          name: "1. Start and verify Minikube (PowerShell)",
          lang: "PowerShell",
          description: "Checks host, kubelet, apiserver and kubeconfig.",
          code: "minikube start\nminikube version\nminikube status\nminikube profile list\nminikube ip"
        },
        {
          name: "2. kubectl context, nodes, namespaces and pods",
          lang: "PowerShell",
          description: "Confirms kubectl targets minikube and lists cluster objects.",
          code: "kubectl config current-context\nkubectl config use-context minikube\nkubectl get nodes -o wide\nkubectl get namespaces\nkubectl get pods -A\nkubectl cluster-info"
        },
        {
          name: "3. Optional practice: deploy my Docker Hub image to Minikube",
          lang: "PowerShell",
          description: "Practice commands (run them yourself) to pull 123harish/harish123:latest into local Kubernetes.",
          code: "kubectl create deployment harish-node --image=123harish/harish123:latest\nkubectl expose deployment harish-node --type=NodePort --port=7000\nkubectl get pods\nkubectl get services\nkubectl port-forward service/harish-node 7000:7000\n# Open http://localhost:7000 (Ctrl+C to stop port-forward)"
        },
        {
          name: "4. Stop and resume cluster",
          lang: "PowerShell",
          description: "Keeps data intact between study sessions.",
          code: "minikube stop\nminikube start"
        }
      ],
      images: [
        { src: "screenshots/process/10-minikube-status-kubectl-nodes-pods.png", caption: "Live verified Minikube and kubectl outputs on my PC: minikube version, status (all Running), profile list, current-context, get nodes -o wide, get pods -A and minikube ip." },
        { src: "screenshots/process/02-docker-desktop-containers-minikube.png", caption: "Docker Desktop Containers view with the running 'minikube' node container alongside minikube status and kubectl version in PowerShell." }
      ]
    },
    {
      id: "dg-part-4",
      tag: "Part 4 · Namespace & IBM Registry",
      title: "Namespace Process — harishtiwari1 & IBM Cloud Container Registry",
      summary: "Create my IBM Cloud Container Registry namespace harishtiwari1 in Sydney (au-syd, registry host au.icr.io), log Docker into that registry, and push the same image to au.icr.io/harishtiwari1/cloudprac:latest.",
      services: ["IBM Cloud CLI", "IBM Cloud Container Registry", "Namespace harishtiwari1", "au.icr.io (Sydney)"],
      links: [
        { label: "IBM Cloud Container Registry console", url: "https://cloud.ibm.com/containers/registry/namespaces" },
        { label: "Companion journal repo: harish-cloud-computing", url: "https://github.com/harishtiwari2005-sudo/harish-cloud-computing" }
      ],
      notes: [
        { type: "warn", text: "CRITICAL STEP: run ibmcloud cr login before docker push to au.icr.io. My first push failed with 'error from registry: Authorization required' until I logged in with ibmcloud cr login." },
        { type: "info", text: "Why does console show Image count = 3 with Repository count = 1? Modern Docker pushes an OCI Image Index plus platform manifests; IBM Cloud counts those manifest objects, while they belong to 1 repository (cloudprac)." }
      ],
      tables: [
        {
          title: "Image URL anatomy for IBM Cloud Container Registry",
          columns: ["Piece", "My value", "Meaning"],
          rows: [
            ["Registry host", "au.icr.io", "Sydney (au-syd) public registry endpoint (use us.icr.io for Dallas, de.icr.io for Frankfurt)"],
            ["Namespace", "harishtiwari1", "Unique name inside that regional registry grouping your repositories"],
            ["Repository", "cloudprac", "Name of the image repository inside the namespace"],
            ["Tag", "latest", "Version tag of the image"],
            ["Full image path", "au.icr.io/harishtiwari1/cloudprac:latest", "<host>/<namespace>/<repository>:<tag>"]
          ]
        }
      ],
      steps: [
        "Run ibmcloud login — a numbered region list appears; type 1 for au-syd (Sydney) and press Enter. (Federated ID users: ibmcloud login --sso)",
        "Install the Container Registry plug-in once: ibmcloud plugin install container-registry -r \"IBM Cloud\" (installed v1.4.2 on my PC).",
        "Target Sydney registry: ibmcloud cr region-set au-syd and confirm with ibmcloud cr region.",
        "Create namespace harishtiwari1 via CLI (ibmcloud cr namespace-add harishtiwari1) OR in console UI: link above -> Create namespace -> Name harishtiwari1, Location Sydney, Resource group Default, Retention 'Retain all images' -> Create.",
        "Check namespace exists: ibmcloud cr namespace-list.",
        "Authenticate Docker to IBM registry: ibmcloud cr login — must print Logged in to 'au.icr.io'.",
        "Tag the image for IBM Cloud: docker tag harishtiwari:latest au.icr.io/harishtiwari1/cloudprac:latest",
        "Push the IMAGE: docker push au.icr.io/harishtiwari1/cloudprac:latest",
        "Verify via CLI: ibmcloud cr image-list and ibmcloud cr image-digests (digest 0dd01e3c1ad8 matches Docker Hub & local).",
        "Verify in browser: IBM Cloud console -> Container Registry -> Namespaces -> harishtiwari1 shows Repository count 1, Image count 3 and au.icr.io/harishtiwari1/cloudprac."
      ],
      codeBlocks: [
        {
          name: "1. IBM Cloud login (Sydney) and plugin install",
          lang: "PowerShell",
          description: "Run once per machine for plugin; login when token expires.",
          code: "ibmcloud login\nibmcloud plugin install container-registry -r \"IBM Cloud\"\nibmcloud cr region-set au-syd\nibmcloud cr region"
        },
        {
          name: "2. Create and list namespace harishtiwari1",
          lang: "PowerShell",
          description: "Creates namespace in target region and lists your namespaces.",
          code: "ibmcloud cr namespace-add harishtiwari1\nibmcloud cr namespace-list"
        },
        {
          name: "3. Log Docker into IBM Cloud Container Registry (required!)",
          lang: "PowerShell",
          description: "Fixes 'Authorization required' error on au.icr.io.",
          code: "ibmcloud cr login\nibmcloud cr region"
        },
        {
          name: "4. Tag and push to namespace harishtiwari1",
          lang: "PowerShell",
          description: "Uses namespace harishtiwari1 on Sydney registry au.icr.io.",
          code: "docker tag harishtiwari:latest au.icr.io/harishtiwari1/cloudprac:latest\ndocker push au.icr.io/harishtiwari1/cloudprac:latest"
        },
        {
          name: "5. Verify images and digests from CLI",
          lang: "PowerShell",
          description: "Confirms cloudprac:latest is stored in namespace harishtiwari1.",
          code: "ibmcloud cr image-list\nibmcloud cr image-digests"
        }
      ],
      images: [
        { src: "screenshots/process/05-ibmcloud-login-cr-plugin.png", caption: "ibmcloud login with region 1 (au-syd) selected ('Targeted region au-syd') and container-registry plugin install." },
        { src: "screenshots/process/06-namespace-harishtiwari1-created.png", caption: "IBM Cloud console confirming namespace harishtiwari1 created in Location: Sydney." },
        { src: "screenshots/process/07-cr-login-push-success-terminal.png", caption: "Real error & fix in one frame: earlier push failed with 'Authorization required', then ibmcloud cr login ('Logged in to au.icr.io') and docker push succeeded." },
        { src: "screenshots/process/08-namespace-images-updated.png", caption: "Namespace harishtiwari1 after push: Repository count 1 and Image count 3 updated." },
        { src: "screenshots/process/09-ibm-registry-console-verified.png", caption: "IBM Cloud Container Registry console verifying image au.icr.io/harishtiwari1/cloudprac inside namespace harishtiwari1 (Sydney)." }
      ]
    },
    {
      id: "dg-errors",
      tag: "Reference · Errors & Cheat-Sheet",
      title: "All Common Errors & Fixes + One-Glance Cheat-Sheet",
      summary: "Quick lookup table for every error across npm, Docker, Docker Hub, Minikube and IBM Cloud Container Registry, plus a single practice block you can copy and run.",
      services: ["Troubleshooting", "Cheat-Sheet"],
      tables: [
        {
          title: "Master error and fix table",
          columns: ["Error / symptom", "Cause", "Fix"],
          rows: [
            ["npm.ps1 cannot be loaded ... running scripts is disabled", "PowerShell ExecutionPolicy Restricted", "Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser (or npm.cmd -v)"],
            ["npm / node is not recognized", "Node not installed or missing from PATH / old terminal open", "Close & reopen PowerShell; add C:\\Program Files\\nodejs to User PATH, or install Node.js LTS from nodejs.org"],
            ["cannot connect to the Docker daemon", "Docker Desktop is closed or still starting", "Open Docker Desktop and wait 30-60 seconds, retry docker info"],
            ["'/Dockerfile': not found (or unable to prepare context)", "Ran docker build in wrong folder or Dockerfile saved as Dockerfile.txt", "cd into project folder; rename file to exact Dockerfile (no .txt)"],
            ["Bind for 0.0.0.0:7000 failed: port is already allocated", "Host port 7000 is busy (or another container maps it)", "Map another host port: docker run -d --name app2 -p 8000:7000 harishtiwari:latest then open localhost:8000"],
            ["The container name \"/...\" is already in use", "Old container (even Exited) holds that name", "docker rm -f <name> or pick a new --name"],
            ["No such image: 123harish/harish123:latest in docker tag", "Reversed tag arguments", "docker tag harishtiwari:latest 123harish/harish123:latest (local source first)"],
            ["Container Up in docker ps, but localhost:7000 won't open", "Started without -p mapping (like my 'eager_gates' container) or container crashed", "Recreate with -p 7000:7000; check docker ps -a and docker logs <name>"],
            ["docker push au.icr.io/... -> Authorization required", "Not logged into IBM Cloud Container Registry", "ibmcloud login then ibmcloud cr login, then docker push again"],
            ["Push works to Docker Hub but fails to wrong IBM host", "Used wrong regional registry host for Sydney", "Use au.icr.io for namespaces in Sydney (au-syd)"],
            ["kubectl fails or shows wrong nodes", "Cluster stopped or kubeconfig context not minikube", "minikube start then kubectl config use-context minikube"]
          ]
        }
      ],
      codeBlocks: [
        {
          name: "Complete practice block — local build to container cleanup",
          lang: "PowerShell",
          description: "Runs the full local cycle from a clean container name.",
          code: "cd C:\\Users\\Haris\\OneDrive\\Desktop\\Docprac\ndocker build -t harishtiwari:latest .\ndocker rm -f my-node-container 2>$null\ndocker run -d --name my-node-container -p 7000:7000 harishtiwari:latest\ndocker ps\ncurl.exe http://localhost:7000\ndocker logs my-node-container\n# When done practising:\ndocker stop my-node-container\ndocker rm my-node-container"
        }
      ],
      images: []
    }
  ]
};
