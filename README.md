# AutoFind — AI-Powered Smart Car Search

AutoFind is an AI-powered car discovery experience that makes vehicle search more natural, intelligent, and user-friendly.

Instead of navigating through multiple filters, users can describe the vehicle they want in natural language. AutoFind interprets the request, extracts structured search criteria, and turns them into an interactive car discovery experience.

The project demonstrates how AI-powered search, reusable recommendation algorithms, and thoughtful user experience design can work together to improve product discovery.

## Live Demo

- **Frontend:** https://ehsankhanahmadi.github.io/smart-search/
- **Backend API:** https://autofind-api.ehsankhanahmadi-web.workers.dev
- **API Documentation:** https://autofind-api.ehsankhanahmadi-web.workers.dev/docs
- **Health Check:** https://autofind-api.ehsankhanahmadi-web.workers.dev/health

## Key Features

### 1. Natural Language Search

Users can describe their desired vehicle using everyday language.

Example:

> I'm looking for a white Peugeot 207, zero mileage, with a reasonable price.

The AI-powered backend interprets the request and extracts structured vehicle filters.

### 2. AI-Powered Filter Extraction

The backend uses an OpenAI-compatible API through GapGPT to understand natural-language queries and convert them into structured search criteria.

Extracted attributes include:

- Vehicle brand and model
- Price and mileage limits
- Production year
- Transmission and fuel type
- Vehicle color and body type
- Paint and technical condition

### 3. Interactive Search Filters

Extracted filters are reflected in the frontend, where users can inspect, modify, or remove individual criteria.

Manual filters and AI-extracted filters work together, keeping the search experience transparent and controllable.

### 4. Smart Vehicle Recommendations

AutoFind goes beyond exact matches by identifying relevant alternatives through reusable recommendation algorithms.

Recommendations are organized into three levels:

- **Gold:** Strongest alternatives
- **Silver:** Relevant alternatives
- **Bronze:** Additional recommendations

The recommendation system considers attributes such as vehicle model, price, production year, mileage, and color to find meaningful alternatives.

### 5. Persian RTL User Interface

The frontend is designed for a Persian-speaking audience, with a right-to-left layout and an interface focused on a straightforward vehicle-search experience.

## Architecture

AutoFind uses a separated frontend and backend architecture.

```text
User
 |
 v
Next.js Frontend
 |
 | Natural-language search request
 v
Cloudflare Python Worker
 |
 v
FastAPI Application
 |
 v
AI Service (GapGPT)
 |
 v
Structured Search Filters
 |
 v
Next.js Frontend
 |
 +--> Interactive Filters
 |
 +--> Vehicle Filtering
 |
 +--> Recommendation Algorithms
 |
 v
Search Results and Recommendations
```

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

The frontend is responsible for the user interface, local vehicle dataset, applying search filters, and generating recommendations.

The application is configured for static export and deployed to GitHub Pages.

### Backend

- Python
- FastAPI
- Pydantic
- Cloudflare Python Workers
- Cloudflare Workers native Fetch API
- GapGPT API
- PyWrangler
- uv

The backend handles natural-language interpretation, filter extraction, normalization, validation, and response formatting.

AI requests are sent through Cloudflare's native Fetch API to avoid relying on Python SSL support in the Pyodide runtime.

### Data

The demo currently uses a local JSON dataset containing vehicle information.

This keeps the demonstration lightweight and allows vehicle filtering and recommendations to run without requiring a production database.

## Project Structure

```text
smart-search/
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   │   └── algorithms/
│   ├── public/
│   │   └── data/
│   ├── types/
│   ├── next.config.ts
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/
│   │   │   ├── routes/
│   │   │   ├── schemas/
│   │   │   └── services/
│   │   └── worker.py
│   ├── pyproject.toml
│   ├── uv.lock
│   ├── wrangler.jsonc
│   └── .env.example
│
├── .github/
│   └── workflows/
│       └── deploy-frontend.yml
│
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Python 3.12 or later
- [uv](https://docs.astral.sh/uv/)
- A Cloudflare account for backend deployment
- A GapGPT API key and a supported model

### 1. Clone the Repository

```bash
git clone https://github.com/EhsanKhanahmadi/smart-search.git
cd smart-search
```

### 2. Configure and Run the Backend Locally

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
uv sync --group dev
```

Create a `.env` file based on `.env.example` and configure your AI provider credentials:

```env
AI_API_KEY=your_api_key
AI_BASE_URL=https://api.gapgpt.ir/v1
AI_MODEL=your_model_id
AI_TIMEOUT_SECONDS=60
```

Run the backend locally:

```bash
uv run pywrangler dev
```

The local API will be available at:

```text
http://localhost:8787
```

API documentation:

```text
http://localhost:8787/docs
```

Health check:

```text
http://localhost:8787/health
```

### 3. Run the Frontend Locally

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create or update `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8787
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:3000
```

For local development, make sure the backend is running and the frontend API configuration points to the local backend.

## Deployment

### Frontend — GitHub Pages

The frontend uses Next.js static export:

```typescript
output: "export"
```

It is configured with the repository base path:

```text
/smart-search
```

The production build is generated in the `frontend/out` directory.

GitHub Actions automatically builds and deploys the frontend to GitHub Pages when changes are pushed to the `main` branch under `frontend/` or the deployment workflow.

To enable deployment:

1. Open the repository settings on GitHub.
2. Navigate to **Settings → Pages**.
3. Set the deployment source to **GitHub Actions**.

The workflow also supports manual execution through the GitHub Actions interface.

The production API URL is supplied during the GitHub Actions build:

```text
https://autofind-api.ehsankhanahmadi-web.workers.dev
```

### Backend — Cloudflare Workers

The backend is configured as a Cloudflare Python Worker using PyWrangler.

#### 1. Authenticate with Cloudflare

From the backend directory:

```bash
uv run pywrangler login
```

Follow the browser instructions to authorize Wrangler.

#### 2. Configure Production Environment Variables

The following non-sensitive variables are configured in `wrangler.jsonc`:

- `AI_BASE_URL`
- `AI_MODEL`
- `AI_TIMEOUT_SECONDS`

The API key must be configured separately as a Cloudflare Secret.

Run:

```bash
uv run pywrangler secret put AI_API_KEY
```

Enter the API key when prompted.

Never commit API keys or other credentials to the repository.

#### 3. Deploy the Worker

```bash
uv run pywrangler deploy
```

After deployment, Wrangler displays the public Worker URL.

#### 4. Verify the Deployment

Health check:

```text
https://autofind-api.ehsankhanahmadi-web.workers.dev/health
```

API documentation:

```text
https://autofind-api.ehsankhanahmadi-web.workers.dev/docs
```

## API

### Natural Language Search

**Endpoint:**

```http
POST /api/search
```

**Example request:**

```json
{
  "query": "207 سفید صفر کیلومتر میخوام"
}
```

The API interprets the natural-language query and returns structured search filters that the frontend can use to display matching vehicles and recommendations.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.