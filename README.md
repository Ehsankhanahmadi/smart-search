# AutoFind — AI-Powered Smart Car Search

AutoFind is an AI-powered car discovery experience that makes vehicle search more natural, intelligent, and user-friendly.

Instead of navigating through multiple filters, users can describe the vehicle they want in natural language. AutoFind interprets the request, extracts structured search criteria, and turns them into an interactive car discovery experience.

The project demonstrates how AI-powered search, reusable recommendation algorithms, and thoughtful user experience design can work together to improve product discovery.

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

### Backend

- Python
- FastAPI
- Pydantic
- OpenAI Python SDK
- GapGPT API
- Cloudflare Python Workers
- PyWrangler
- uv

The backend handles natural-language interpretation, filter extraction, normalization, validation, and response formatting.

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
│   └── types/
│
├── backend/
│   ├── app/
│   │   ├── core/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── tests/
│   ├── pyproject.toml
│   ├── uv.lock
│   ├── pylock.toml
│   ├── worker.py
│   ├── wrangler.jsonc
│   └── .env.example
│
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Python 3.12 or later
- [uv](https://docs.astral.sh/uv/)
- A Cloudflare account for deployment
- A GapGPT API key and a supported model

### 1. Clone the Repository

```bash
git clone https://github.com/EhsanKhanahmadi/smart-search.git
cd smart-search
```

### 2. Configure and Run the Backend Locally

Go to the backend directory:

```bash
cd backend
```

Install the project dependencies:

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

Run the backend locally using PyWrangler:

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

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:3000
```

Make sure the frontend API configuration points to the local backend at `http://localhost:8787`.

## Deploying the Backend to Cloudflare

The backend is configured as a Cloudflare Python Worker using PyWrangler.

### 1. Authenticate with Cloudflare

From the backend directory:

```bash
uv run pywrangler login
```

Follow the browser instructions to authorize Wrangler.

### 2. Deploy the Worker

```bash
uv run pywrangler deploy
```

The deployment command bundles the Python application and its supported dependencies and publishes the Worker to Cloudflare.

After deployment, Wrangler displays the public Worker URL.

### 3. Configure Production Secrets

Local `.env` values are used for local development. Production credentials must be configured separately in Cloudflare.

Run the following commands from the backend directory:

```bash
uv run pywrangler secret put AI_API_KEY
uv run pywrangler secret put AI_BASE_URL
uv run pywrangler secret put AI_MODEL
uv run pywrangler secret put AI_TIMEOUT_SECONDS
```

Enter each value when prompted. Secret values should never be committed to the repository.

### 4. Verify the Deployment

Replace the example URL with the actual Worker URL provided by Wrangler:

```text
https://autofind-api.<your-subdomain>.workers.dev/health
```

Open the API documentation at:

```text
https://autofind-api.<your-subdomain>.workers.dev/docs
```

## API

### Search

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