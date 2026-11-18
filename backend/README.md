# Credit Card Fraud Detection Backend (FastAPI + Scikit-learn)

This directory contains the Python Machine Learning backend for the **Credit Card Fraud Detection System** college mini project.

## 1. Prerequisites
- Python 3.9+
- Public Credit Card Fraud Detection Dataset (`creditcard.csv` from ULB / Kaggle)

## 2. Installation
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

## 3. Train the Random Forest Model
Place `creditcard.csv` inside `backend/` and run:
```bash
python train_model.py
```
This trains a `RandomForestClassifier` with `StandardScaler` on `Time`, `V1`–`V28`, and `Amount`, and saves the model artifacts in `backend/artifacts/`.

## 4. Start the FastAPI Server
```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Once running, the React frontend connects to `http://127.0.0.1:8000/predict` to perform real-time predictions.
