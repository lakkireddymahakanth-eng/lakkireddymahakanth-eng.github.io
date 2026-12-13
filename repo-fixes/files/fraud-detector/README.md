# Credit Card Fraud Detector

Binary classifier that flags fraudulent card transactions in a highly imbalanced dataset. Each model is a scikit-learn pipeline (StandardScaler → model), tuned with 5-fold `GridSearchCV` on F1 and evaluated on a stratified 20% hold-out set.

## Results (hold-out test set)

| Model | Precision | Recall | F1 | ROC-AUC |
|---|---|---|---|---|
| **Random Forest** (200 trees, max_depth=None) | **0.942** | **0.827** | **0.880** | 0.957 |
| Logistic Regression (C=10) | 0.831 | 0.653 | 0.731 | 0.957 |

Accuracy is above 99.9% for both models, but that number is meaningless here, because predicting "not fraud" for every row already scores about 99.8%. Precision/recall on the fraud class and PR-AUC are what matter. *(The numbers above come from `results/results.csv`. Re-run `python main.py` after the latest change, which adds PR-AUC and fixed random seeds, and update this table.)*

## Pipeline

```mermaid
flowchart LR
  A[data/creditcard.csv] --> B[Stratified train/test split 80/20]
  B --> C[Pipeline: StandardScaler → model]
  C --> D[GridSearchCV, 5-fold, scoring=F1]
  D --> E[Evaluate on hold-out:<br/>precision, recall, F1, PR-AUC, ROC-AUC]
  E --> F[results/results.csv]
```

## Quick start

```bash
pip install -r requirements.txt
# Download the Kaggle "Credit Card Fraud Detection" dataset (mlg-ulb/creditcardfraud)
# and place creditcard.csv in data/  (it is git-ignored, ~150 MB)
python main.py
```

## Project structure

```
src/
  config.py         random seed, test size, CV folds
  data_loader.py    CSV loading
  preprocessing.py  stratified split on the `Class` label
  pipeline.py       StandardScaler + model pipeline
  models.py         models + hyper-parameter grids
  train.py          GridSearchCV
  evaluate.py       imbalanced-classification metrics
main.py             runs the full experiment
notebooks/          exploration
reports/            case study
```

## Limitations & next steps

- Choose the decision threshold from a precision–recall curve and the business cost of false positives vs. missed fraud, instead of the default 0.5.
- Try `class_weight="balanced"`, SMOTE (`imbalanced-learn` is already in requirements) and gradient boosting (XGBoost/LightGBM).
- Use a time-based split, since fraud patterns drift.
- Serve the model behind an API with drift monitoring (see the MLOps roadmap).
