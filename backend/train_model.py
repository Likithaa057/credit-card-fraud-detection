"""
Train a Random Forest Classifier on the public Credit Card Fraud Detection dataset
(creditcard.csv) and save the trained model and feature scaler for FastAPI inference.

Expected dataset columns:
  Time, V1, V2, ..., V28, Amount, Class (0 = Genuine, 1 = Fraudulent)
"""

from pathlib import Path
import joblib
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

BASE_DIR = Path(__file__).resolve().parent
DATASET_PATH = BASE_DIR / "creditcard.csv"
ARTIFACTS_DIR = BASE_DIR / "artifacts"

FEATURE_COLUMNS = ["Time"] + [f"V{i}" for i in range(1, 29)] + ["Amount"]


def train() -> None:
    if not DATASET_PATH.exists():
        raise FileNotFoundError(
            f"Dataset not found at {DATASET_PATH}. "
            "Please download 'creditcard.csv' from the public Credit Card Fraud Detection "
            "dataset and place it inside the backend/ directory."
        )

    print(f"Loading dataset from {DATASET_PATH}...")
    df = pd.read_csv(DATASET_PATH)

    missing_cols = [col for col in FEATURE_COLUMNS + ["Class"] if col not in df.columns]
    if missing_cols:
        raise ValueError(f"Dataset is missing required columns: {missing_cols}")

    X = df[FEATURE_COLUMNS].copy()
    y = df["Class"].astype(int)

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    # Scale Time and Amount while preserving PCA components V1..V28
    scaler = StandardScaler()
    X_train[["Time", "Amount"]] = scaler.fit_transform(X_train[["Time", "Amount"]])
    X_test[["Time", "Amount"]] = scaler.transform(X_test[["Time", "Amount"]])

    print("Training RandomForestClassifier...")
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=16,
        class_weight="balanced",
        n_jobs=-1,
        random_state=42,
    )
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    print("\nConfusion Matrix:")
    print(confusion_matrix(y_test, y_pred))
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, digits=4))

    ARTIFACTS_DIR.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, ARTIFACTS_DIR / "fraud_model.joblib")
    joblib.dump(scaler, ARTIFACTS_DIR / "scaler.joblib")
    print(f"\nSaved model artifacts to {ARTIFACTS_DIR}")


if __name__ == "__main__":
    train()
