
"""
FastAPI REST API for Credit Card Fraud Detection.
Uses a trained Random Forest model to classify transactions.
0 -> Genuine Transaction
1 -> Potential Fraudulent Transaction
"""

from pathlib import Path
from typing import Literal

import joblib
import pandas as pd

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# Project paths
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "artifacts" / "fraud_model.joblib"

# Input feature columns
FEATURE_COLUMNS = ["Time"] + [f"V{i}" for i in range(1, 29)] + ["Amount"]


# Create FastAPI application
app = FastAPI(
    title="Credit Card Fraud Detection API",
    description="Random Forest Machine Learning API",
    version="1.0.0",
)


# Enable frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Load trained model
model = None

if MODEL_PATH.exists():
    model = joblib.load(MODEL_PATH)
    print("Random Forest model loaded successfully!")
else:
    print("Warning: Trained model not found!")


# Transaction input structure
class TransactionInput(BaseModel):
    Time: float = Field(..., ge=0)

    V1: float
    V2: float
    V3: float
    V4: float
    V5: float
    V6: float
    V7: float
    V8: float
    V9: float
    V10: float
    V11: float
    V12: float
    V13: float
    V14: float
    V15: float
    V16: float
    V17: float
    V18: float
    V19: float
    V20: float
    V21: float
    V22: float
    V23: float
    V24: float
    V25: float
    V26: float
    V27: float
    V28: float

    Amount: float = Field(..., ge=0)


# Prediction response structure
class PredictionResponse(BaseModel):
    prediction: Literal[0, 1]
    label: str
    fraud_probability: float
    amount: float
    time: float
    model: str


# Health check endpoint
@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "model_loaded": model is not None,
        "algorithm": "RandomForestClassifier"
    }


# Fraud prediction endpoint
@app.post("/predict", response_model=PredictionResponse)
def predict_fraud(transaction: TransactionInput):

    if model is None:
        raise HTTPException(
            status_code=503,
            detail="Trained model not found."
        )

    # Convert input into DataFrame
    payload = transaction.model_dump()

    df = pd.DataFrame(
        [payload],
        columns=FEATURE_COLUMNS
    )

    # Predict transaction
    pred = int(model.predict(df)[0])

    # Calculate fraud probability
    probabilities = model.predict_proba(df)[0]

    fraud_prob = float(
        probabilities[list(model.classes_).index(1)]
    )

    # Return prediction
    return PredictionResponse(
        prediction=pred,

        label=(
            "Potential Fraudulent Transaction"
            if pred == 1
            else "Genuine Transaction"
        ),

        fraud_probability=round(fraud_prob, 4),

        amount=transaction.Amount,

        time=transaction.Time,

        model="RandomForestClassifier"
    )
