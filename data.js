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
    { label: "Internship Days", value: "2" },
    { label: "IBM Cloud Services", value: "3" },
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
    "Cloudant automatically adds _id (unique identifier) and _rev (revision) to every document."
  ],
  securityNotes: [
    "Never commit API keys or service credentials to GitHub.",
    "Use placeholders such as {API_KEY} and {SERVICE_URL} in documentation and code samples.",
    "In this app, any credentials you enter stay in browser memory only and are never saved or transmitted anywhere except directly to IBM Cloud.",
    "Rotate your API key from the IBM Cloud dashboard if it is ever exposed."
  ]
};
