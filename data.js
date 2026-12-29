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
    { label: "Internship Days", value: "3" },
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
      title: "Node.js, Docker, Docker Hub & IBM Cloud Container Registry",
      summary: "Containerized a Node.js + Express app ('Hello docker' on port 7000), built the Docker image harishtiwari:latest, pushed it to Docker Hub (123harish/harish123), created the IBM Cloud Container Registry namespace harishtiwari1 in Sydney (au.icr.io) and pushed the same image to au.icr.io/harishtiwari1/cloudprac:latest.",
      services: ["Node.js (Express)", "Docker", "Docker Hub", "IBM Cloud Container Registry"],
      links: [
        { label: "Docker Hub: 123harish/harish123", url: "https://hub.docker.com/r/123harish/harish123" },
        { label: "Full Docker journal (harish-cloud-computing)", url: "https://github.com/harishtiwari2005-sudo/harish-cloud-computing" },
        { label: "Day 3 code in this repo", url: "https://github.com/harishtiwari2005-sudo/work-flow-station/tree/main/docker-node-app" }
      ],
      steps: [
        "Write app.js (Express listening on port 7000) and Dockerfile (FROM node:20, WORKDIR /app, COPY package*.json, RUN npm install, COPY . ., EXPOSE 7000, CMD [\"node\", \"app.js\"]) in Docprac.",
        "Run npm install express and test locally with node app.js (open http://localhost:7000).",
        "Build the Docker image with docker build -t harishtiwari:latest . and run a container with port mapping: docker run -d --name my-node-container -p 7000:7000 harishtiwari:latest.",
        "Log in to Docker Hub (docker login), tag the image as 123harish/harish123:latest and push it with docker push. Only images are pushed, never running containers.",
        "Log in to IBM Cloud (ibmcloud login, region au-syd) and install the container-registry plugin (ibmcloud plugin install container-registry -r \"IBM Cloud\").",
        "Create the namespace harishtiwari1 in Sydney (ibmcloud cr namespace-add harishtiwari1, or Console > Containers > Container Registry > Namespaces).",
        "Authenticate Docker with IBM Cloud Container Registry using ibmcloud cr login (otherwise docker push fails with 'Authorization required').",
        "Tag for the Sydney registry: docker tag harishtiwari:latest au.icr.io/harishtiwari1/cloudprac:latest, then push with docker push au.icr.io/harishtiwari1/cloudprac:latest.",
        "Verify in IBM Cloud with ibmcloud cr image-list and ibmcloud cr image-digests, and confirm the image digest matches Docker Hub."
      ],
      commands: [
        {
          name: "1. Run Node.js app locally",
          description: "Install Express in the Docprac folder and start the server on port 7000 (single-line commands work directly in PowerShell).",
          code: "cd C:\\Users\\Haris\\OneDrive\\Desktop\\Docprac\nnpm install express\nnode app.js"
        },
        {
          name: "2. Build image and run container",
          description: "Build from Dockerfile and run in the background with host port 7000 mapped to container port 7000.",
          code: "docker build -t harishtiwari:latest .\ndocker images\ndocker run -d --name my-node-container -p 7000:7000 harishtiwari:latest\ndocker ps\ncurl http://localhost:7000"
        },
        {
          name: "3. Push image to Docker Hub (123harish/harish123)",
          description: "Tag syntax is docker tag <LOCAL_IMAGE:TAG> <DOCKERHUB_USER>/<REPO>:<TAG> (local source first).",
          code: "docker login\ndocker tag harishtiwari:latest 123harish/harish123:latest\ndocker push 123harish/harish123:latest\ndocker pull 123harish/harish123:latest"
        },
        {
          name: "4. IBM Cloud login, plugin & namespace harishtiwari1",
          description: "Install the container-registry plugin once, create the namespace in Sydney, and log Docker into au.icr.io.",
          code: "ibmcloud login\nibmcloud plugin install container-registry -r \"IBM Cloud\"\nibmcloud cr namespace-add harishtiwari1\nibmcloud cr namespace-list\nibmcloud cr login\nibmcloud cr region"
        },
        {
          name: "5. Tag and push to IBM Cloud Container Registry",
          description: "Sydney namespace harishtiwari1 uses the regional registry host au.icr.io.",
          code: "docker tag harishtiwari:latest au.icr.io/harishtiwari1/cloudprac:latest\ndocker push au.icr.io/harishtiwari1/cloudprac:latest"
        },
        {
          name: "6. Verify the uploaded image in IBM Cloud",
          description: "Lists the tagged repository and digests in your IBM Cloud namespaces.",
          code: "ibmcloud cr image-list\nibmcloud cr image-digests"
        }
      ],
      images: [
        { src: "screenshots/process/01-nodejs-npm-install-vscode.png", caption: "1. Node.js + Express code in VS Code and npm install (65 packages added)" },
        { src: "screenshots/process/02-docker-desktop-containers-minikube.png", caption: "2. Docker Desktop containers view with running app container and minikube" },
        { src: "screenshots/process/03-docker-hub-tag-push-pull-terminal.png", caption: "3a. Terminal: docker tag and docker push to 123harish/harish123 on Docker Hub" },
        { src: "screenshots/process/04-docker-hub-tags-latest-live.png", caption: "3b. Docker Hub Tags page: 123harish/harish123:latest live (linux/amd64, 382 MB)" },
        { src: "screenshots/process/05-ibmcloud-login-cr-plugin.png", caption: "4. Terminal: ibmcloud login (au-syd) and container-registry plugin install" },
        { src: "screenshots/process/06-namespace-harishtiwari1-created.png", caption: "5. IBM Cloud console: namespace harishtiwari1 created in Sydney" },
        { src: "screenshots/process/07-cr-login-push-success-terminal.png", caption: "6a. Terminal: ibmcloud cr login followed by successful docker push to au.icr.io" },
        { src: "screenshots/process/08-namespace-images-updated.png", caption: "6b. Namespace harishtiwari1 after push: Repository count 1 and Image count 3" },
        { src: "screenshots/process/09-ibm-registry-console-verified.png", caption: "7. IBM Cloud Container Registry console: au.icr.io/harishtiwari1/cloudprac verified in namespace harishtiwari1" }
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
    "A Docker image packages code, runtime and dependencies so the same image runs locally, on Docker Hub and in IBM Cloud.",
    "Only images are pushed to registries (docker push), never running containers.",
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
