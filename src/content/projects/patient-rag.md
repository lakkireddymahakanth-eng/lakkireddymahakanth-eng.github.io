---
title: "MediRAG — AI Patient Assistant"
summary: "Built a local medical-document assistant with voice, retrieval, appointment scheduling, and emergency workflows."
track: ["ai", "ml", "fullstack", "responsible-ai"]
stack: ["Python", "Streamlit", "Ollama", "Llama 3", "FAISS / ChromaDB", "Docker"]
repo: "https://github.com/lakkireddymahakanth-eng/PATIENT_ASSISTANT_RAG"
cover: "/images/projects/patient-rag.svg"
metrics:
  - { label: "Answer relevance (self-reported)", value: "~82%" }
  - { label: "OCR extraction (self-reported)", value: "~93%" }
  - { label: "Container setup (self-reported)", value: "< 5 min" }
role: "Solo personal project."
featured: true
order: 4
date: 2026-12-13
status: "evaluation"
---

## The project

MediRAG is a local-first patient assistance project for understanding personal medical documents. Its published project description covers PDF, image, and text ingestion; OCR for scanned documents; retrieval grounded in patient context; and responses generated with a locally hosted language model.

## Capabilities

- **Document understanding:** Tesseract OCR extracts text from scanned prescriptions and documents before chunking with overlap.
- **Retrieval augmented generation:** the project uses local semantic retrieval and sends relevant context to a local Llama model through Ollama. An earlier version used ChromaDB; a later iteration moved to FAISS.
- **Voice interaction:** Faster-Whisper handles speech input, with Edge TTS and Pygame for spoken responses.
- **Appointments:** a voice or chat flow gathers the visit reason, preferred date and time, and location. The project description says it checks doctor schedules and sends 24-hour and 2-hour reminders.
- **Emergency flow:** a post describes keyword-based detection and a location-aware emergency workflow. This is a project description, not a claim of a live or independently validated emergency dispatch service.

## Reported evaluation

Earlier self-measured results: about 82% response relevance, 93% OCR extraction accuracy, and a containerised setup in under five minutes. A reproducible evaluation suite (retrieval recall@k, MRR, emergency-detection precision/recall) is being added to the repository.

## Safety and limitations

This is an experimental project, not medical advice or a substitute for emergency services. Use synthetic data in public demos. Cloud deployment and stronger healthcare authentication are future work; no production compliance claim is made.
