# Project Plan (The 4-Phase Build)

This project follows the ETL (Extract, Transform, Load) pattern common in Big Data, but specialized for AI:

---

### Phase 1: The Extraction (Main.ts)
Use Crawlee and Playwright to mimic a human browsing documentation sites. We use the Readability algorithm here to ensure we only save "knowledge" and not "noise" (like headers and navbars).

### Phase 2: The Infrastructure (Docker)
Deploying ChromaDB as your "long-term memory" and Ollama as your "local brain." This ensures your data stays private and utilizes your GPU for maximum speed.

### Phase 3: The Ingestion (Ingest.ts)
Chunking the text into digestible pieces and "vectorizing" them. This is where your GPU converts English text into 768-dimensional math vectors.

### Phase 4: The Retrieval (Query.ts)
Creating a RAG (Retrieval-Augmented Generation) loop. When you ask a question, the system searches the database for the right context before the AI speaks.

---

## Why This Approach?

There are three main reasons why this specific architecture is better than just using ChatGPT:

- **Zero Hallucinations**: Traditional AI "guesses" based on training data. This system is forced to look at the exact documentation you scraped before it answers. If it's not in the docs, it won't make it up.

- **Privacy & Cost**: You aren't paying for cloud AI services. You are running models locally. Your code and documentation stay on your machine.

- **Hardware Optimization**: This project leverages your local GPU and CPU resources, which usually sit idle during standard development.

---

## What's Next? (The Roadmap)

Now that the core engine is working, here is how you can level it up:

- **UI Integration**: Currently, you chat in the terminal. The next step is building a simple web frontend that talks to your query.ts logic so you have a "ChatGPT-like" web interface.

- **Multi-Source Knowledge**: Add more sources. You can scrape additional documentation sites and add them to the same ChromaDB collection. Your AI will then understand multiple frameworks and libraries.

- **Agentic Search**: Upgrade the logic so if the AI doesn't find the answer in your local database, it can automatically trigger a fresh scrape of a specific URL to find the missing info.