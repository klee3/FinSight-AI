# Finsight AI

**From hundreds of pages to instant insight — where deep reading meets intelligent conversation.**

Finsight AI is an AI-powered document analysis tool designed to help users quickly extract insights from large financial reports. Built with finance students and analysts in mind, it transforms lengthy annual reports and filings into interactive, queryable knowledge.

---

## Overview

Annual financial reports can exceed 300 pages, making it time-consuming to manually extract meaningful insights. Finsight AI solves this problem by:

- Reading and analyzing long financial documents in minutes
- Extracting key insights and summaries
- Highlighting important financial data
- Allowing users to chat directly with the document

Instead of scrolling through dense reports, users can simply upload a document and ask questions in natural language.

---

## Features

- Upload and process large PDF financial reports  
- Fast document analysis (300+ pages supported)  
- Interactive chat with context-aware responses  
- Intelligent semantic search across document sections  
- Insight extraction from complex financial language  

---

## How It Works

Finsight AI uses modern large language models combined with retrieval-augmented generation (RAG):

1. **Document Parsing** – Uploaded PDFs are processed and structured.
2. **Chunking & Embedding** – Content is broken into manageable segments and converted into semantic embeddings.
3. **Semantic Retrieval** – Relevant sections are retrieved based on user queries.
4. **AI Response Generation** – The system generates precise, context-aware answers grounded in the document.

This approach ensures accuracy while maintaining fast response times.

---

## Tech Stack

- Large Language Models (LLMs)
- Retrieval-Augmented Generation (RAG)
- Semantic Embeddings
- PDF Parsing Tools
- Modern Web Framework (Frontend + Backend)

---

## Use Cases

- Finance students analyzing annual reports  
- Investors researching company performance  
- Analysts reviewing earnings filings  
- Anyone needing fast insight from long financial documents  

---

## Limitations

- Accuracy depends on document quality and formatting  
- Complex financial tables may require further refinement  
- Not intended to replace professional financial advice  

---

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in `.env.local` to your Gemini API key
3. Run the app:
   `npm run dev`

---


## Future Improvements

- Financial ratio and trend analysis  
- Multi-year and cross-company comparisons  
- Data visualizations and charts  
- Integration with real-time financial data sources  

---

## Vision

Finsight AI aims to make financial analysis faster, smarter, and more accessible. By turning static documents into interactive knowledge, it bridges the gap between raw data and actionable insight.

---

## Contributing

Contributions, suggestions, and feedback are welcome. Feel free to open issues or submit pull requests.

---
