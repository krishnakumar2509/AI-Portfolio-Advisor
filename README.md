# 🚀 AI Portfolio Advisor

An AI-powered career guidance platform that helps users understand their skills, explore job opportunities, and receive personalized career recommendations.

## 🌟 Overview

AI Portfolio Advisor is a full-stack web application built using React.js, Node.js, and Express.js, integrated with Cloudflare Workers AI.

The platform provides AI-powered career guidance, similar job recommendations, and personalized follow-up advice to support career development.

## ✨ Features

- **AI Career Advisor** – Get personalized career recommendations using AI.
- **Similar Job Recommendations** – Discover job roles related to your interests and skills.
- **AI Follow-up Guidance** – Continue conversations and get additional career advice.
- **Skill Assessment** – Explore and evaluate your skills.
- **Career Resources** – Access career-related learning resources.
- **Learning Roadmaps** – Explore career development paths.
- **Analytics Dashboard** – View career-related information and progress.
- **Chat History** – Access previous AI conversations.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Vite | Frontend development |
| Node.js | Backend runtime |
| Express.js | REST API |
| Cloudflare Workers AI | AI integration |
| GLM-4.7-Flash | AI model |
| LocalStorage | Browser-side data storage |

## 🏗️ Architecture

```text
        React Frontend
              |
              | HTTP Requests
              v
       Node.js + Express
              |
              | API Request
              v
      Cloudflare Workers AI
              |
              v
         AI Response
              |
              v
        React Frontend
```

The React frontend communicates with the Express backend. The backend securely communicates with Cloudflare Workers AI and returns the generated responses.

## 📂 Project Structure

```text
AI-Portfolio-Advisor/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── data/
│       ├── pages/
│       ├── services/
│       ├── styles/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── ai.js
│   ├── ai.test.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── README.md
└── README-CLOUDFLARE-SETUP.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js 20.19 or later
- npm
- Cloudflare account with Workers AI enabled
- Cloudflare API token with permission to run Workers AI models

### 1. Clone the repository

```bash
git clone https://github.com/krishnakumar2509/AI-Portfolio-Advisor.git
```

```bash
cd AI-Portfolio-Advisor
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder and configure:

```env
CF_ACCOUNT_ID=your_cloudflare_account_id
CF_API_TOKEN=your_cloudflare_api_token
CF_MODEL=@cf/zai-org/glm-4.7-flash
PORT=5000
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Backend health check |
| POST | `/api/analyze` | AI-powered career analysis |
| POST | `/api/similar-jobs` | Similar job recommendations |
| POST | `/api/advisor-followup` | Follow-up career guidance |

## 🔐 Security

- Cloudflare API credentials are stored in the backend `.env` file.
- Environment files containing secrets are excluded from Git.
- The frontend communicates with the backend instead of accessing Cloudflare directly.
- AI API requests are rate-limited.

**Never expose your Cloudflare API token or upload your `.env` file to GitHub.**

## 🧪 Testing

From the `server` directory:

```bash
npm run check
npm test
```

The included tests mock Cloudflare responses and do not verify live account credentials.

## 👨‍💻 Developer

**Krishna Kumar**

MCA Student | Aspiring Full Stack Developer

## 🔗 Project Links

- **GitHub Repository:** https://github.com/krishnakumar2509/AI-Portfolio-Advisor
- **LinkedIn Project Announcement:** https://www.linkedin.com/posts/krishnakumar-b-89b074291_reactjs-nodejs-expressjs-ugcPost-7537564222197616641-zCm6/

## 🙌 Acknowledgement

This project was developed as part of my continuous learning journey in full-stack web development and AI integration.

Feedback and suggestions are welcome!
