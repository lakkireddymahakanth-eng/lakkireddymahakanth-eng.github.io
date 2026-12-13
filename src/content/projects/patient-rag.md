---
title: "MediRAG — AI Patient Assistant"
summary: "Built a local medical-document assistant with voice, retrieval, appointment scheduling, and emergency workflows."
track: ["ai", "ml", "fullstack", "responsible-ai"]
stack: ["Python", "Streamlit", "Ollama", "Llama 3", "FAISS / ChromaDB", "Docker"]
repo: "https://github.com/lakkireddymahakanth-eng/PATIENT_ASSISTANT_RAG"
cover: "/images/projects/patient-rag.svg"
metrics:
  - { label: "Answer relevance", value: "~82% reported on LinkedIn" }
  - { label: "OCR extraction", value: "~93% reported on LinkedIn" }
  - { label: "Container setup", value: "Under 5 minutes reported" }
role: "Personal project; implementation details and results are self-reported on LinkedIn."
featured: true
order: 3
date: 2026-12-13
status: "evaluation"
---

## The project

MediRAG is a local-first patient assistance project for understanding personal medical documents. Its published project description covers PDF, image, and text ingestion; OCR for scanned documents; retrieval grounded in patient context; and responses generated with a locally hosted language model.

## Project capabilities described on LinkedIn

- **Document understanding:** Tesseract OCR extracts text from scanned prescriptions and documents before chunking with overlap.
- **Retrieval augmented generation:** the project uses local semantic retrieval and sends relevant context to a local Llama model through Ollama. LinkedIn posts describe an earlier ChromaDB implementation and a later FAISS iteration; they are separate project snapshots.
- **Voice interaction:** Faster-Whisper handles speech input, with Edge TTS and Pygame for spoken responses.
- **Appointments:** a voice or chat flow gathers the visit reason, preferred date and time, and location. The project description says it checks doctor schedules and sends 24-hour and 2-hour reminders.
- **Emergency flow:** a post describes keyword-based detection and a location-aware emergency workflow. This is a project description, not a claim of a live or independently validated emergency dispatch service.

## Reported evaluation

LinkedIn posts report approximately 82% response relevance and 93% OCR extraction accuracy. They also report a containerized setup time under five minutes. These figures are self-reported and have not been independently reproduced for this portfolio.

## Safety and limitations

This is an experimental project, not medical advice or a substitute for emergency services. Use synthetic data in public demos. The LinkedIn profile lists cloud deployment and stronger healthcare authentication as future work; no production compliance claim is made here.
