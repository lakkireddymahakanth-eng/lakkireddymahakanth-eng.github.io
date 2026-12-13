# Data

Raw data is not committed (it was ~53 MB). Download it into this folder before running `main.py`.

## 1. EU DSA Transparency Database → `data/dsa/`

1. Go to https://transparency.dsa.ec.europa.eu/ → **Data Download**.
2. Download the daily dump used in the analysis (Facebook, 2026-01-01, "full" export).
3. Extract the `sor-facebook-2026-01-01-full-*.csv` files into `data/dsa/`.

## 2. Jigsaw Toxic Comment dataset → `data/jigsaw.csv`

1. Download the Jigsaw Toxic Comment Classification data from Kaggle (account required).
2. Save the training CSV as `data/jigsaw.csv`.

Expected layout:

```
data/
  dsa/sor-facebook-2026-01-01-full-00006-00000.csv
  dsa/...
  jigsaw.csv
```
