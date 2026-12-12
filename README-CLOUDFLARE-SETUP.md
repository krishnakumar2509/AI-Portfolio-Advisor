# AI Portfolio Advisor — Cloudflare Workers AI setup

The backend uses **Cloudflare Workers AI only**. It does not contain a Gemini integration or a Gemini fallback.

## Requirements

- Node.js 20.19+ (Node.js 22 LTS recommended)
- A Cloudflare account with Workers AI enabled
- A Cloudflare API token with permission to run Workers AI models

## 1. Configure the backend

Open a terminal in `server/` and install dependencies:

```bash
npm install
```

Copy `.env.example` to `.env` and fill in your Cloudflare credentials:

```env
CF_ACCOUNT_ID=your_cloudflare_account_id
CF_API_TOKEN=your_cloudflare_api_token
CF_MODEL=@cf/zai-org/glm-4.7-flash
PORT=5000
```

Keep `server/.env` private. It is ignored by Git. Never put these credentials in the React `client/` environment or use a `VITE_` prefix.

## 2. Start the backend

```bash
npm run dev
```

The API listens on `http://localhost:5000` by default.

Health check: `GET http://localhost:5000/api/health`

The health endpoint reports whether Cloudflare credentials are configured. It does not make a billable model request.

## 3. Start the frontend

In another terminal, open `client/`:

```bash
npm install
npm run dev
```

For a deployed backend, set `VITE_API_URL` in the frontend deployment environment to the Express API base URL. This variable is the backend URL, not a secret.

## 4. AI endpoints

- `POST /api/analyze` — personalized career advice
- `POST /api/similar-jobs` — related job titles
- `POST /api/advisor-followup` — follow-up career advice conversation

The React app continues to call Express. Only the Express backend communicates with Cloudflare.

## 5. Verify the backend code

From `server/`:

```bash
npm run check
npm test
```

The included tests mock the Cloudflare HTTP response. They verify request construction, JSON parsing, missing-credential handling, and rate-limit classification. They do **not** prove that your Cloudflare account credentials or live model access work. Test a real request after adding your own credentials.

## 6. Deploying

On Render or another backend host, add `CF_ACCOUNT_ID`, `CF_API_TOKEN`, `CF_MODEL`, and `PORT` as environment variables. Do not upload `.env`.
