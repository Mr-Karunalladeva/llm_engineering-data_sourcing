import { Chroma } from "@langchain/community/vectorstores/chroma";
import { Ollama, OllamaEmbeddings } from "@langchain/ollama";
import { RetrievalQAChain } from "@langchain/classic/chains";
import * as readline from 'node:readline/promises';

// 1. Setup hardware-accelerated AI via Ollama (RTX 4070)
const embeddings = new OllamaEmbeddings({
    model: "nomic-embed-text",
    baseUrl: "http://localhost:11434",
});

const model = new Ollama({
    model: "llama3.2:latest", // Or use llama3.1:8b for better logic
    temperature: 0.2,     // Lower temperature = more factual
});

// 2. Connect to your existing ChromaDB collection
const vectorStore = await Chroma.fromExistingCollection(embeddings, {
    collectionName: "nestjs-docs",
    url: "http://localhost:8000",
});

// 3. Create the RAG Chain
const chain = RetrievalQAChain.fromLLM(model, vectorStore.asRetriever(5));

// 4. Interactive CLI loop
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

console.log("\n🤖 NestJS AI Assistant Ready! (Type 'exit' to quit)");

while (true) {
    const question = await rl.question("\n❓ Ask a question: ");
    
    if (question.toLowerCase() === 'exit') break;

    console.log("⏳ Thinking...");
    const response = await chain.call({ query: question });
    
    console.log("\n💡 Answer:");
    console.log(response.text);
}

rl.close();