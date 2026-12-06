# AutoFind — AI-Powered Smart Car Search

AutoFind is an AI-powered car discovery experience designed to make vehicle search more natural, intelligent, and user-friendly.

Instead of forcing users to navigate through multiple filters, AutoFind allows them to describe the car they are looking for in natural language. The system interprets their request, extracts structured search criteria, and transforms those criteria into an interactive car discovery experience.

**AutoFind is not just a basic search application. It is a product-focused demonstration of how AI, search algorithms, and thoughtful user experience design can work together to improve the way people discover products.**

## The Idea Behind the Product

Traditional car marketplaces often require users to understand and manually configure multiple filters before finding relevant vehicles.

AutoFind approaches this problem differently:

- Users describe their needs in natural language.
- AI interprets the request and extracts relevant vehicle attributes.
- The extracted criteria are converted into structured filters.
- Users can see and modify the extracted filters directly.
- Matching vehicles and intelligent recommendations are presented based on the selected criteria.

The goal is to reduce search friction while keeping the experience transparent and controllable.

## Key Features

### 1. Natural Language Search

Users can describe their desired vehicle using everyday language.

For example:

> I'm looking for a black automatic JAC S5, with a maximum budget of 2 billion Tomans and less than 50,000 km mileage.

The AI-powered backend interprets the request and extracts the relevant search criteria.

### 2. AI-Powered Filter Extraction

The backend uses an OpenAI-compatible API to interpret natural language and convert it into structured vehicle filters.

Extracted attributes include:

- Brand and model
- Price and mileage limits
- Production year
- Transmission and fuel type
- Vehicle color and body type
- Paint and technical condition

The AI is responsible for understanding the user's request, while the actual vehicle filtering is handled by the frontend.

### 3. Interactive Search Filters

Extracted filters are automatically reflected in the sidebar.

Users can inspect, modify, or remove individual filters at any time.

This keeps AI-assisted search transparent and gives users control over their search experience.

### 4. Smart Vehicle Recommendations

Beyond displaying directly matching vehicles, AutoFind includes a recommendation system designed to discover relevant alternatives.

Recommendations are organized into three levels:

- **Gold:** Strongest matches
- **Silver:** Relevant alternatives
- **Bronze:** Additional recommendations

The recommendation algorithms consider vehicle attributes and similarity criteria to provide more useful alternatives instead of simply displaying unrelated vehicles.

### 5. Product-Focused User Experience

The interface is designed around the user's search journey.

Rather than treating AI as a separate feature, AutoFind integrates it directly into the product experience:

- Natural language search as the primary entry point
- Visible AI processing feedback
- Automatically populated filters
- Direct access to matching vehicles
- Clearly separated recommendation groups
- Manual control over search criteria

The objective is to make the technology useful to the user, rather than making the user adapt to the technology.

## Architecture

AutoFind uses a separated frontend and backend architecture.

```text
User
 |
 v
Next.js Frontend
 |
 | Natural Language Search
 v
FastAPI Backend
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
 +--> Interactive Filter Sidebar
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

The frontend is responsible for the user interface, local vehicle data, applying filters, and generating recommendations.

### Backend

- Python
- FastAPI
- Pydantic
- OpenAI Python SDK
- GapGPT API

The backend handles natural language interpretation, filter extraction, normalization, validation, and response formatting.

### Data

The demo currently uses a local JSON dataset containing vehicle information.

This keeps the demonstration lightweight and allows the search and recommendation experience to be tested without requiring a production database.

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
│   │   └── images/
│   └── types/
│
├── backend/
│   ├── app/
│   │   ├── core/
│   │   ├── routes/
│   │   ├── schemas/
│   │   └── services/
│   ├── requirements.txt
│   └── .env.example
│
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Python 3.11+
- A GapGPT API key and a supported model

### 1. Clone the Repository

```bash
git clone <https://github.com/Ehsankhanahmadi/smart-search>
cd smart-search
```

### 2. Configure the Backend

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment.

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file based on `.env.example` and configure your AI provider credentials:

```env
AI_API_KEY=your_api_key
AI_BASE_URL=https://api.gapgpt.ir/v1
AI_MODEL=your_model_id
AI_TIMEOUT_SECONDS=60
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

The API will be available at:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Configure the Frontend

Open a separate terminal:

```bash
cd frontend
npm install
```

Create a `.env.local` file in the frontend directory:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Design Philosophy

AutoFind was built with a product-oriented approach.

The focus was not only on implementing an AI API or building a functional search page. The project explores how an intelligent backend can improve a real user-facing product.

Some of the main design considerations include:

- Reducing the number of manual steps required to search.
- Converting unstructured user intent into structured data.
- Keeping AI-generated filters visible and editable.
- Separating exact matches from alternative recommendations.
- Using dedicated algorithms to improve recommendation relevance.
- Maintaining a clear separation between AI interpretation and deterministic search logic.

This approach makes the product easier to understand, test, and extend.

## Project Status

AutoFind is currently a functional demonstration project.

It showcases an end-to-end natural language search workflow, AI-based filter extraction, interactive filtering, and algorithmic vehicle recommendations using a sample dataset.

It is not intended to represent a production-ready marketplace or a live inventory platform.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

**Built with a focus on AI integration, search relevance, and better product experiences.**