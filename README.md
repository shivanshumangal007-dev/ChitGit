<div align="center">

# ChitGit

### Your codebase, finally in focus.

Bring a GitHub repository into ChitGit, ask questions in plain English, and get answers grounded in the project’s code.

[Explore local setup](LOCAL_SETUP.md) · [See how it works](#how-it-works) · [Browse the stack](#built-with)

<br />

</div>

![ChitGit repository indexing and code chat overview](Frontend/public/chitgit-banner.svg)

<br />

## Get to know a codebase faster

New project, unfamiliar architecture, or a feature buried somewhere in the repo? ChitGit turns a GitHub repository into a searchable workspace where you can explore the code through conversation.

### Ask better questions of your code

|  |  |
| --- | --- |
| **Understand the flow**<br />Ask how a route, feature, or service works and get an explanation based on repository context. | **Find the right files**<br />Semantic search helps surface relevant code even when you do not know the exact filename or symbol. |
| **Keep projects organized**<br />Create a separate conversation space for each repository and return to it when you need a refresher. | **Stay grounded**<br />Answers use the indexed project context, helping you connect explanations back to the code you already have. |

## How it works

1. **Connect a repository** — paste a GitHub repository URL into your workspace.
2. **Prepare the code** — ChitGit reads useful files, skips common generated and binary files, and splits code into searchable chunks.
3. **Ask away** — semantic retrieval finds relevant project context and an AI model uses it to answer your question.

## Built with

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Zustand
- **API:** FastAPI and Pydantic
- **Repository access:** PyGithub
- **Code search:** FastEmbed embeddings and Qdrant vector search
- **AI responses:** OpenRouter
- **Persistence and auth:** SQLModel, SQLAlchemy, and JWT

Qdrant is optional at runtime. If it is unavailable, the API can continue without repository indexing or search and reports that state to the frontend.

## Project map

```text
Frontend/   Product page, authenticated workspace, and API client
Server/     FastAPI routes, authentication, repository ingestion, and chat
```

## Run it locally

Want to try ChitGit on your machine? Follow the [local setup guide](LOCAL_SETUP.md) for prerequisites, environment variables, and launch commands.

## License

ChitGit is available under the [MIT License](LICENSE).
