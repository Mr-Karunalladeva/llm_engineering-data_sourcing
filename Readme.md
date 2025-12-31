# Local Brain AI Assistant (RAG Pipeline)

A fully local, hardware-accelerated Retrieval-Augmented Generation (RAG) system that scrapes the official documentation and provides an interactive AI chat interface. No API keys, no subscriptions, and 100% privacy.

## Highlights
- **Local LLM:** Powered by Ollama (Llama 3.2).
- **Smart Scraping:** Uses Mozilla Readability to extract clean text without ads or navbars.
- **Fast Vector Search:** Persistent storage using ChromaDB.

## My Hardware Setup
This project is optimized for high-end mobile workstations:
- **Processor:** Intel® Core™ i9-14900HX (24C / 32T)
- **Graphics:** NVIDIA® GeForce RTX™ 4070 8GB (TGP 130W)
- **Memory:** 32GB DDR5-5600

---

## Tech Stack
| Component | Technology |
| :--- | :--- |
| **Framework** | LangChain (v0.3+) |
| **Scraper** | Crawlee + Playwright |
| **Text Extraction** | @mozilla/readability |
| **Vector Database** | ChromaDB |
| **Local LLM** | Ollama (Llama 3.2 + Nomic-Embed-Text) |

---

## Getting Started

### 1. Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed.
- [Ollama](https://ollama.com/) installed and running.
- Pull the necessary models:
  ```bash
  ollama pull llama3.2
  ollama pull nomic-embed-text
  ```

### 2. Infrastructure
Start the local vector database using Docker:

```Bash
docker-compose up -d
```

### 3. Installation

```Bash
npm install
```

### 4. Running the Pipeline
Follow these steps in order to build your local knowledge base:

Scrape: Extract data from NestJS docs.

```Bash
npm run start
```

Ingest: Process text and save to the vector store.

```Bash
npm run ingest
```

Chat: Start the interactive AI assistant.

```Bash
npm run chat
```

### Line-by-Line Breakdown
The Scraper (src/main.ts)
PlaywrightCrawler: Fires up a headless browser to handle the heavy site.

Readability Parser: Strips away the "noise" (menus, sidebars) so the AI only learns from the actual documentation.

Request Queue: Manages link discovery to ensure we stay on docs.nestjs.com and avoid duplicates.

The Brain (src/ingest.ts)
Text Splitting: Breaks long pages into 1000-character chunks so the AI can find specific answers quickly.

Embeddings: Uses the GPU to turn English text into mathematical vectors for semantic search.

The Chat (src/query.ts)
Retrieval Chain: When you ask a question, it finds the top 3 most relevant doc chunks and "feeds" them to the LLM as context.

Zero Hallucination: The system is instructed to only answer based on the provided docs.

### 🤝 Contributing
Feel free to fork this repo and add more data sources (e.g., TypeORM or GraphQL docs).

If you found the YouTube walkthrough helpful, don't forget to ⭐ this repo!
