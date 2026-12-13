---
title: "Credit Card Fraud Detector"
summary: "Imbalanced binary classification on 0.17%-fraud card data: scikit-learn pipelines tuned with stratified CV and judged on precision/recall."
track: ["ml"]
stack: ["Python", "scikit-learn", "Random Forest", "Logistic Regression", "GridSearchCV"]
repo: "https://github.com/lakkireddymahakanth-eng/fraud-detector"
cover: "/images/projects/fraud-detector.svg"
metrics:
  - { label: "Precision (fraud class)", value: "0.942" }
  - { label: "Recall (fraud class)", value: "0.827" }
  - { label: "F1 (fraud class)", value: "0.880" }
  - { label: "ROC-AUC", value: "0.957" }
role: "Solo project."
featured: false
order: 8
date: 2026-12-13
status: "active"
---

## Problem

In card transactions almost nothing is fraud, so a model that always says "not fraud" scores about 99.8% accuracy and is useless. The job is to catch fraud without flooding analysts with false alarms.

## What I built

- **Pipelines:** each model is a scikit-learn `StandardScaler → model` pipeline, with a stratified 80/20 split on the Kaggle credit-card dataset.
- **Tuning:** 5-fold `GridSearchCV` on F1 for Logistic Regression and Random Forest.
- **Evaluation:** precision, recall, F1, PR-AUC and ROC-AUC on the fraud class. Accuracy is reported but explicitly ignored.

## Results

On the hold-out set, the Random Forest (200 trees) reached precision 0.942, recall 0.827, F1 0.880 and ROC-AUC 0.957, against F1 0.731 for Logistic Regression.

## Next

Gradient-boosted models, a cost-based decision threshold, and a FastAPI service with drift monitoring.
