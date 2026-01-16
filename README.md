# CareLink: Healthcare Support & Volunteer Portal

##  Project Overview
CareLink is a simple web prototype designed to help NGOs manage **Volunteer Registration** and **Patient Support** requests efficiently.

##  Key Features
1.  **Multi-Purpose Form:** Users can select between Volunteer Registration, Patient Support, or General Contact.
2.  **AI/Automation Concept:** * **Auto-Triage System:** The app uses client-side keyword analysis to read the "Bio/Message" field.
    * **Instant Tagging:** It automatically detects medical urgency (e.g., "Trauma", "Emergency") or specialties (e.g., "Cardiology") and tags the profile before submission.
3.  **Backend Integration:** Connects to a Node.js server to log and store data.

## Tech Stack
* **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
* **Backend:** Node.js, Express.js
* **Automation:** JavaScript-based Keyword Logic (Simulated NLP)

##  How to Run
1.  Install dependencies: `npm install`
2.  Start the backend: `node server.js`
3.  Open `index.html` in a browser.