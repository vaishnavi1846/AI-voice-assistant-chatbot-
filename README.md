AI Voice Assistant – Multilingual Intelligent Assistant
Overview

This project is a JavaScript-based AI Voice Assistant that enables natural, voice-driven interaction using modern web technologies.
The assistant understands user queries, responds intelligently, and supports both Hindi and English for input and output.

The system is designed with a secure client–server architecture, where the frontend handles user interaction and voice features, while the backend securely manages AI and cybersecurity intelligence APIs.

Key Features

Multilingual voice interaction (Hindi and English)

Speech-to-text and text-to-speech support

Chat history management with contextual memory

Smart greeting logic based on chat count

Time-aware responses (date and time–based conditions)

Light and Dark mode toggle

Voice input and voice output controls

Stop speaking functionality

Clean conversational responses without emojis

Structured and readable responses for technical topics

Voice Capabilities

Uses Web Speech API for speech recognition

Uses Speech Synthesis API for voice responses

Automatically detects language (Hindi or English)

Supports manual microphone toggle

Handles speech interruptions gracefully

AI & Intelligence Layer

The assistant integrates Google Gemini API to generate intelligent, conversational responses and handle general queries such as:

Technical explanations

Career guidance

General knowledge

Cybersecurity awareness

Contextual follow-up questions

Cybersecurity & Threat Intelligence APIs

The backend securely integrates multiple real-world cybersecurity intelligence APIs:

Shodan API
Retrieves open ports, services, and network exposure of IP addresses

VirusTotal API
Scans URLs and checks for malicious indicators

AbuseIPDB API
Evaluates IP reputation and reports abuse confidence

Have I Been Pwned (HIBP) API
Checks whether an email address has appeared in known data breaches

CERT-IN RSS Feed
Fetches official cybersecurity advisories from India’s national CERT

All API keys are handled securely on the server side and are not included in this repository.

Tech Stack
Frontend

JavaScript

HTML

CSS

React.js

Web Speech API (Speech Recognition & Text-to-Speech)

Backend

Python

Flask

Flask-CORS

Requests library

AI & APIs

Google Gemini API

Shodan API

VirusTotal API

AbuseIPDB API

Have I Been Pwned API

CERT-IN RSS Feed

Project Architecture

Frontend (React)
→ Sends user input and voice commands
→ Backend (Flask API)
→ AI & Cybersecurity APIs
→ Processed response
→ Frontend renders text and voice output

Running the Project Locally
Backend Setup

Navigate to backend folder

pip install -r requirements.txt


Create a .env file:

GEMINI_API_KEY=your_key_here
SHODAN_API_KEY=your_key_here
VIRUSTOTAL_API_KEY=your_key_here
ABUSEIPDB_API_KEY=your_key_here
HIBP_API_KEY=your_key_here


Start Flask server:

python app.py


Backend runs on:

http://localhost:5000

Frontend Setup
npm install
npm run dev


Open in browser:

http://localhost:5173

Sample Queries

Explain CVE in simple terms

Find open ports on 8.8.8.8

Check if google.com is malicious

Check if test@example.com
 was in a data breach

Show latest CERT-IN alerts

What is ransomware and how to stay safe

Security Notice

For security reasons:

API keys are not uploaded to this repository

Users must provide their own API keys using environment variables

This follows industry-standard best practices

Use Cases

AI voice assistant experimentation

Cybersecurity awareness and education

Portfolio project for web, AI, or cybersecurity roles

Learning full-stack integration with real APIs

Demonstration of secure API handling



# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
