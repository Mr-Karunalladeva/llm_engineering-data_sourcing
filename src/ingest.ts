import fs from 'fs';
import path from 'path';
import { Chroma } from "@langchain/community/vectorstores/chroma";
import { OllamaEmbeddings } from "@langchain/ollama";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { Document } from "@langchain/core/documents";

// 1. Setup local embeddings using your i9/RTX power via Ollama
const embeddings = new OllamaEmbeddings({
    model: "nomic-embed-text", // Fast and highly accurate local model
    baseUrl: "http://localhost:11434",
});

// 2. Configure ChromaDB
const vectorStore = new Chroma(embeddings, {
    collectionName: "nestjs-docs",
    url: "http://localhost:8000", 
});

// 3. Text Splitter (Optimized for technical docs)
const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 800,
    chunkOverlap: 100,
});

async function run() {
    const dataDir = './storage/datasets/default';
    const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json'));

    console.log(`🚀 Vectorizing ${files.length} pages...`);

    for (const file of files) {
        const filePath = path.join(dataDir, file);
        const rawData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

        // Prepare document for LangChain
        const doc = new Document({
            pageContent: rawData.content,
            metadata: { title: rawData.title, url: rawData.url }
        });

        // Split into smaller chunks for better AI accuracy
        const chunks = await splitter.splitDocuments([doc]);

        // Add to ChromaDB
        await vectorStore.addDocuments(chunks);
        console.log(`✅ Stored: ${rawData.title}`);
    }

    console.log("\n🔥 RAG Database is ready!");
}

run().catch(console.error);