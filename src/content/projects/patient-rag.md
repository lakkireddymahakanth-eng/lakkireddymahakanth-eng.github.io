---
title: "MediRAG — AI Patient Assistant"
summary: "Experimental local medical-document RAG with a Streamlit interface and keyword-based emergency checks."
track: ["ai", "ml", "fullstack", "responsible-ai"]
stack: ["Python", "Streamlit", "Ollama", "ChromaDB", "Docker"]
repo: "https://github.com/lakkireddymahakanth-eng/PATIENT_ASSISTANT_RAG"
cover: "/images/projects/patient-rag.svg"
metrics:
  - { label: "Recall@5", value: "Not scored (0 verified questions)" }
  - { label: "MRR", value: "Not scored (0 verified questions)" }
  - { label: "Emergency recall (30 cases)", value: "100%" }
  - { label: "Verified evaluation questions", value: "0 / 50" }
role: "Solo personal project."
featured: false
order: 4
date: 2026-12-20
status: "evaluation"
---

## The project

MediRAG is an experimental local assistant that retrieves chunks from medical PDFs and passes
context to an Ollama model. Its Streamlit interface includes document ingestion, patient
context, voice services, appointment booking, and keyword-based emergency detection.

## Capabilities

- **Document retrieval:** PDF text is split into overlapping chunks and stored in ChromaDB
  with source name, chunk index and one-based source page metadata.
- **Generation:** retrieved context is sent to a locally hosted Ollama model.
- **Input and output:** the code includes Whisper voice input, gTTS speech output, image OCR,
  and PDF report parsing.
- **Appointments and safety:** appointment booking logic and a keyword emergency detector
  are implemented. The repository does not implement appointment reminders.

## Evaluation

The recorded Recall@5 of 2% and MRR of 0.0067 used 50 guessed golden pages. A rerun before
fixing the evaluator scored 4% / 0.0267 on the same draft labels. Inspection found reference
and cover pages among the labels; all rows remain flagged for review. The evaluator also uses SHA-256 vectors instead of the Ollama embeddings used by the
application. Production indexing now records one-based PDF page metadata for each chunk. It now excludes unreviewed labels, so no retrieval score is available until the
golden set is checked against the source PDFs. No labels were changed to match retrieval.

The measured safety set contains 30 emergency and 30 non-emergency messages. After adding
`vision loss` and `cannot breathe` to the emergency patterns, precision is 30/30 (100%) and
recall is 30/30 (100%). Command: `python -m evals.run`; date: 2026-12-20.

## Safety and limitations

This is an experimental project, not medical advice or a substitute for emergency services. Use synthetic data in public demos. Cloud deployment and stronger healthcare authentication are future work; no production compliance claim is made.
