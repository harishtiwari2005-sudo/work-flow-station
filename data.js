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
    { label: "Internship Days", value: "6" },
    { label: "IBM Cloud Services", value: "4" },
    { label: "Database", value: "harish_2004" },
    { label: "Region", value: "au-syd" }
  ],
  journal: [
    {
      day: "Day 1",
      title: "Watson Speech to Text & Text to Speech",
      summary: "Provisioned two IBM Watson AI services in the Sydney region (au-syd) and called their REST APIs with curl using an API key and service URL.",
      services: ["Watson Speech to Text", "Watson Text to Speech"],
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
      services: ["IBM Cloudant"],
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
      title: "Docker — Local Image Build and Container Run",
      summary: "Built a Node.js + Express app ('Hello docker' on port 7000) and packaged it into a local Docker image harishtiwari:latest (image ID 0dd01e3c1ad8). Ran it as a container on port 7000 and verified containers in Docker Desktop.",
      services: ["Node.js (Express)", "Docker Engine", "Dockerfile", "Docker Desktop"],
      links: [
        { label: "Docker documentation", url: "https://docs.docker.com/get-started/" },
        { label: "Day 3 Docker code in this repo", url: "https://github.com/harishtiwari2005-sudo/work-flow-station/tree/main/docker-node-app" }
      ],
      steps: [
        "Create the project folder Docprac with app.js (Express app on port 7000 returning 'Hello docker') and Dockerfile (FROM node:20, WORKDIR /app, COPY package*.json, RUN npm install, COPY . ., EXPOSE 7000, CMD [\"node\", \"app.js\"]).",
        "Install dependencies locally with npm install express and test with node app.js, opening http://localhost:7000.",
        "Build the Docker image from the Dockerfile: docker build -t harishtiwari:latest . (the dot is the build context).",
        "Confirm the local image exists with docker images (harishtiwari:latest, ID 0dd01e3c1ad8).",
        "Start a container with port mapping: docker run -d --name my-node-container -p 7000:7000 harishtiwari:latest.",
        "Verify with docker ps, docker logs my-node-container (prints 'hi') and curl http://localhost:7000 (prints 'Hello docker').",
        "Stop and clean up when done: docker stop my-node-container and docker rm my-node-container."
      ],
      commands: [
        {
          name: "1. Run Node.js app locally first",
          description: "Install Express in Docprac and start the server on port 7000 to confirm the code works before Dockerizing.",
          code: "cd C:\\Users\\Haris\\OneDrive\\Desktop\\Docprac\nnpm install express\nnode app.js"
        },
        {
          name: "2. Build the Docker image locally",
          description: "Reads ./Dockerfile and builds image harishtiwari:latest on your computer.",
          code: "docker build -t harishtiwari:latest .\ndocker images"
        },
        {
          name: "3. Run a container with port mapping",
          description: "-d runs in background, -p 7000:7000 maps host port 7000 to container port 7000.",
          code: "docker run -d --name my-node-container -p 7000:7000 harishtiwari:latest\ndocker ps"
        },
        {
          name: "4. Test HTTP response and container logs",
          description: "Checks the running app and the startup console log.",
          code: "curl.exe http://localhost:7000\ndocker logs my-node-container"
        },
        {
          name: "5. Stop and remove the container",
          description: "Cleanly stops the container and frees its name.",
          code: "docker stop my-node-container\ndocker rm my-node-container"
        }
      ],
      images: [
        { src: "screenshots/process/01-nodejs-npm-install-vscode.png", caption: "Day 3: VS Code with Express app and Dockerfile, npm install (65 packages added)" }
      ]
    },
    {
      day: "Day 4",
      title: "Docker Hub — Tagging, Pushing and Pulling Images",
      summary: "Logged in to Docker Hub, tagged my local image as 123harish/harish123:latest, pushed it to the public Docker Hub repository 123harish/harish123, pulled it back to verify, and confirmed the live 'latest' tag on the Docker Hub Tags page.",
      services: ["Docker Hub", "docker tag", "docker push", "docker pull"],
      links: [
        { label: "Docker Hub: 123harish/harish123", url: "https://hub.docker.com/r/123harish/harish123" },
        { label: "Docker Hub Tags page", url: "https://hub.docker.com/r/123harish/harish123/tags" }
      ],
      steps: [
        "On hub.docker.com go to Repositories -> Create repository: namespace 123harish, name harish123, visibility Public.",
        "Authenticate the local Docker client with Docker Hub using docker login.",
        "Learn the tag order: docker tag <LOCAL_IMAGE:TAG> <DOCKERHUB_USER>/<REPO>:<TAG>. The existing local image MUST come first.",
        "First I tried the wrong order (docker tag 123harish/harish123 harishtiwari:latest) and got 'Error response from daemon: No such image: 123harish/harish123:latest'.",
        "Fixed it with: docker tag harishtiwari:latest 123harish/harish123:latest (creates an alias on the same image ID 0dd01e3c1ad8).",
        "Push with docker push 123harish/harish123:latest — all layers upload and finish with digest sha256:0dd01e3c1ad8... size 856.",
        "Verify by pulling back with docker pull 123harish/harish123:latest (same Digest sha256:0dd01e3c1ad8...).",
        "Open Docker Hub in the browser -> 123harish/harish123 -> Tags tab: confirm 'latest' is listed for linux/amd64 with compressed size 382 MB and digest 4524c55a4687."
      ],
      commands: [
        {
          name: "1. Log in to Docker Hub",
          description: "Opens browser or asks for Docker Hub username and password / personal access token.",
          code: "docker login"
        },
        {
          name: "2. Tag the local image for Docker Hub",
          description: "Correct order: existing local image first, new Docker Hub name second.",
          code: "docker tag harishtiwari:latest 123harish/harish123:latest\ndocker images"
        },
        {
          name: "3. Push and pull to verify",
          description: "Uploads image layers to Docker Hub and pulls them back by digest.",
          code: "docker push 123harish/harish123:latest\ndocker pull 123harish/harish123:latest"
        },
        {
          name: "4. Run the image directly from Docker Hub",
          description: "Anyone can pull this public image and run it on their machine.",
          code: "docker run -d --name dockerhub-demo -p 7000:7000 123harish/harish123:latest\ncurl.exe http://localhost:7000"
        }
      ],
      images: [
        { src: "screenshots/process/03-docker-hub-tag-push-pull-terminal.png", caption: "Day 4: Terminal — wrong tag order error, fixed tag, successful push (digest 0dd01e3c...) and pull" },
        { src: "screenshots/process/04-docker-hub-tags-latest-live.png", caption: "Day 4: Docker Hub Tags page — 123harish/harish123:latest live (linux/amd64, 382 MB compressed)" }
      ]
    },
    {
      day: "Day 5",
      title: "Minikube — Local Kubernetes Cluster",
      summary: "Started and verified a local Kubernetes cluster with Minikube (v1.39.0) using the Docker driver on my PC. Checked minikube status, kubectl context, cluster node (Kubernetes v1.37.0, IP 192.168.49.2, STATUS Ready) and system pods in the kube-system namespace.",
      services: ["Minikube v1.39.0", "Kubernetes v1.37.0", "kubectl", "Docker driver (containerd)"],
      links: [
        { label: "Minikube official docs", url: "https://minikube.sigs.k8s.io/docs/start/" },
        { label: "Kubernetes kubectl reference", url: "https://kubernetes.io/docs/reference/kubectl/" }
      ],
      steps: [
        "Minikube runs a single-node local Kubernetes cluster for learning and testing Kubernetes without cloud cost. On my PC minikube.exe is in C:\\Program Files\\Kubernetes\\Minikube and kubectl comes from Docker Desktop.",
        "Start the cluster with minikube start (uses the Docker driver — it creates the 'minikube' node container inside Docker Desktop).",
        "Check component health with minikube status: host Running, kubelet Running, apiserver Running, kubeconfig Configured.",
        "Check profile details with minikube profile list: profile 'minikube', driver 'docker', runtime 'containerd', IP 192.168.49.2, version v1.37.0, status OK.",
        "Confirm kubectl is pointing at Minikube: kubectl config current-context returns 'minikube'.",
        "Inspect the node with kubectl get nodes -o wide: 1 node 'minikube', STATUS Ready, ROLES control-plane, VERSION v1.37.0, OS Debian GNU/Linux 12 (bookworm).",
        "Inspect cluster pods across all namespaces with kubectl get pods -A: 9 system pods in the kube-system namespace (coredns, etcd-minikube, kindnet, kube-apiserver, kube-controller-manager, kube-proxy, kube-scheduler, storage-provisioner) all Running.",
        "Two meanings of 'namespace': in Kubernetes a namespace separates cluster objects (like kube-system), whereas on Day 6 in IBM Cloud Container Registry a namespace groups image repositories under au.icr.io/<namespace>/."
      ],
      commands: [
        {
          name: "1. Start Minikube and check status",
          description: "Starts the local Kubernetes cluster and shows host, kubelet, apiserver and kubeconfig state.",
          code: "minikube start\nminikube version\nminikube status"
        },
        {
          name: "2. Verify kubectl context and node",
          description: "Makes sure kubectl targets the minikube context and that the node is Ready.",
          code: "kubectl config current-context\nkubectl get nodes -o wide\nkubectl cluster-info"
        },
        {
          name: "3. Check Kubernetes namespaces and pods",
          description: "Lists all namespaces and all pods with -A (all namespaces).",
          code: "kubectl get namespaces\nkubectl get pods -A"
        },
        {
          name: "4. Optional practice: run my Docker Hub image on Minikube",
          description: "Deploys the public 123harish/harish123 image from Day 4 to local Kubernetes and forwards port 7000.",
          code: "kubectl create deployment harish-node --image=123harish/harish123:latest\nkubectl expose deployment harish-node --type=NodePort --port=7000\nkubectl get pods\nkubectl port-forward service/harish-node 7000:7000"
        },
        {
          name: "5. Stop and resume Minikube",
          description: "minikube stop pauses the cluster while keeping data; start brings it back.",
          code: "minikube stop\nminikube start"
        }
      ],
      images: [
        { src: "screenshots/process/10-minikube-status-kubectl-nodes-pods.png", caption: "Day 5: Live verified output of minikube version/status/profile, kubectl get nodes and kubectl get pods -A on my PC" },
        { src: "screenshots/process/02-docker-desktop-containers-minikube.png", caption: "Day 5: Docker Desktop with the running 'minikube' node container and minikube status in PowerShell" }
      ]
    },
    {
      day: "Day 6",
      title: "Namespace (harishtiwari1) & IBM Cloud Container Registry",
      summary: "Logged in to IBM Cloud (region au-syd), installed the container-registry plugin, created namespace harishtiwari1 in Sydney (au.icr.io), authenticated Docker with ibmcloud cr login, and pushed the image to au.icr.io/harishtiwari1/cloudprac:latest.",
      services: ["IBM Cloud CLI", "IBM Cloud Container Registry", "Namespace harishtiwari1", "au.icr.io"],
      links: [
        { label: "IBM Cloud Container Registry console", url: "https://cloud.ibm.com/containers/registry/namespaces" },
        { label: "Full journal repo: harish-cloud-computing", url: "https://github.com/harishtiwari2005-sudo/harish-cloud-computing" }
      ],
      steps: [
        "In IBM Cloud Container Registry a namespace is a unique name inside a regional registry host. Image path format: <registry-host>/<namespace>/<repository>:<tag> -> au.icr.io/harishtiwari1/cloudprac:latest.",
        "Run ibmcloud login: it shows a numbered region list (1 = au-syd); I selected 1 and got 'Targeted region au-syd'. (If your account uses a federated ID, run ibmcloud login --sso.)",
        "Install the plugin: ibmcloud plugin install container-registry -r \"IBM Cloud\" (on my PC it installed container-registry[cr] 1.4.2).",
        "Create namespace harishtiwari1 in Sydney: ibmcloud cr namespace-add harishtiwari1, or Console -> Containers -> Container Registry -> Namespaces -> Create namespace (Location: Sydney, Resource group: Default, Retention: Retain all images).",
        "Check with ibmcloud cr namespace-list and ibmcloud cr region (registry 'au.icr.io' for Sydney).",
        "Run ibmcloud cr login to log Docker into IBM Cloud Container Registry ('Logged in to au.icr.io'). Without this, docker push failed earlier with 'error from registry: Authorization required'.",
        "Tag for IBM Cloud: docker tag harishtiwari:latest au.icr.io/harishtiwari1/cloudprac:latest (or tag from 123harish/harish123:latest — same image ID 0dd01e3c1ad8).",
        "Push: docker push au.icr.io/harishtiwari1/cloudprac:latest, then verify with ibmcloud cr image-list and ibmcloud cr image-digests.",
        "Confirm in IBM Cloud console Namespaces page: harishtiwari1 (Sydney) has Repository count 1, Image count 3 (OCI index + manifests), and au.icr.io/harishtiwari1/cloudprac listed."
      ],
      commands: [
        {
          name: "1. IBM Cloud login (Sydney au-syd) and plugin install",
          description: "Log in to IBM Cloud, target au-syd, and install the container-registry (cr) plug-in once.",
          code: "ibmcloud login\nibmcloud plugin install container-registry -r \"IBM Cloud\"\nibmcloud cr region-set au-syd"
        },
        {
          name: "2. Create and list namespace harishtiwari1",
          description: "Creates the namespace in the target region and lists all namespaces.",
          code: "ibmcloud cr namespace-add harishtiwari1\nibmcloud cr namespace-list"
        },
        {
          name: "3. Log Docker into IBM Cloud Container Registry",
          description: "Required before pushing; fixes 'Authorization required' errors on au.icr.io.",
          code: "ibmcloud cr login\nibmcloud cr region"
        },
        {
          name: "4. Tag and push to namespace harishtiwari1",
          description: "Tags image for au.icr.io/harishtiwari1 and uploads it.",
          code: "docker tag harishtiwari:latest au.icr.io/harishtiwari1/cloudprac:latest\ndocker push au.icr.io/harishtiwari1/cloudprac:latest"
        },
        {
          name: "5. Verify images and digests in IBM Cloud",
          description: "Confirms cloudprac:latest is stored under namespace harishtiwari1.",
          code: "ibmcloud cr image-list\nibmcloud cr image-digests"
        }
      ],
      images: [
        { src: "screenshots/process/05-ibmcloud-login-cr-plugin.png", caption: "Day 6: ibmcloud login with region 1 (au-syd) selected and container-registry 1.4.2 plugin install" },
        { src: "screenshots/process/06-namespace-harishtiwari1-created.png", caption: "Day 6: IBM Cloud console namespace harishtiwari1 created (Location: Sydney)" },
        { src: "screenshots/process/07-cr-login-push-success-terminal.png", caption: "Day 6: ibmcloud cr login (Logged in to au.icr.io) and successful docker push" },
        { src: "screenshots/process/08-namespace-images-updated.png", caption: "Day 6: Namespace harishtiwari1 updated after upload (Repository count 1, Image count 3)" },
        { src: "screenshots/process/09-ibm-registry-console-verified.png", caption: "Day 6: IBM Cloud Container Registry Namespaces page verifying au.icr.io/harishtiwari1/cloudprac in namespace harishtiwari1" }
      ]
    }
  ],
  sampleDocument: {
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
  },
  takeaways: [
    "IBM Cloud services are consumed through REST APIs and can be tested with curl.",
    "Watson Speech to Text and Text to Speech convert between spoken audio and text.",
    "Authentication uses an API key plus a service URL specific to the instance and region.",
    "Cloudant is schema-less: each JSON document can have its own fields, nested objects and arrays.",
    "Cloudant automatically adds _id (unique identifier) and _rev (revision) to every document.",
    "A Docker image packages code, runtime and dependencies so the same image runs locally and on any registry.",
    "Only images are pushed to registries (docker push), never running containers.",
    "Minikube gives a real single-node Kubernetes cluster locally using Docker as the driver, managed with kubectl.",
    "Registries need separate logins: docker login for Docker Hub and ibmcloud cr login for IBM Cloud Container Registry (au.icr.io)."
  ],
  securityNotes: [
    "Never commit API keys or service credentials to GitHub.",
    "Use placeholders such as {API_KEY} and {SERVICE_URL} in documentation and code samples.",
    "In this app, any credentials you enter stay in browser memory only and are never saved or transmitted anywhere except directly to IBM Cloud.",
    "Rotate your API key from the IBM Cloud dashboard if it is ever exposed.",
    "Keep .env and node_modules in .gitignore and .dockerignore so secrets and local dependencies never enter git or Docker images."
  ]
};
