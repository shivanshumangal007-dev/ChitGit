# Run ChitGit locally

This guide starts the FastAPI backend and Vite frontend on your machine.

## Prerequisites

- Python 3.11 or newer
- Node.js 20 or newer
- pnpm (or npm)
- An OpenRouter API key for AI answers
- A GitHub token for repository access (recommended for GitHub API rate limits)
- A SQL database URL; SQLite works for local development
- Qdrant for semantic indexing and search (optional; the app can start without it)

## 1. Configure the backend

Create `Server/.env` using `Server/.env.example` as a starting point, then provide the required values:

```dotenv
GITHUB_TOKEN=your_github_token
QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=
OPENROUTER_API_KEY=your_openrouter_api_key
DATABASE_URL=sqlite:///./chitgit.db
JWT_SECRET_KEY=replace_with_a_long_random_secret
JWT_ALGORITHM=HS256
ENV=development
```

`QDRANT_URL` and `QDRANT_API_KEY` can point to a hosted Qdrant cluster. If Qdrant is unavailable, the backend still starts and runs without repository indexing and search.

Install dependencies and start the API:

```bash
cd Server
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The API is available at `http://localhost:8000`. In development, FastAPI docs are at `http://localhost:8000/docs`.

## 2. Configure the frontend

The frontend defaults to the local API at `http://localhost:8000`. To use another backend URL, create `Frontend/.env`:

```dotenv
VITE_BACKEND_API_URL=http://localhost:8000
```

Install dependencies and start Vite:

```bash
cd Frontend
pnpm install
pnpm dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). The product page is at `/`, with login and registration at `/login` and `/register`; after login, the workspace is at `/app`.

## Optional frontend checks

From `Frontend/`, you can run:

```bash
pnpm build
pnpm lint
```
