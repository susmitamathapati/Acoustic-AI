from pathlib import Path
import joblib
import pandas as pd

from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    f1_score,
    classification_report,
    confusion_matrix
)

BASE = Path(r"D:\Acoustic-AI\ML")
DIAG = BASE / "models" / "v10" / "diagnostics" / "random_forest_baseline"
OUT = BASE / "models" / "v10" / "experiments" / "rf_experiment_b_max_depth_20"

TRAIN_FILE = DIAG / "train_advanced_features.csv"
VAL_FILE = DIAG / "validation_advanced_features.csv"

FEATURES = [
    "spectral_centroid",
    "spectral_bandwidth",
    "spectral_rolloff",
    "zero_crossing_rate",
    "rms_energy"
]

print("Loading V10 training and validation features...")
train = pd.read_csv(TRAIN_FILE)
val = pd.read_csv(VAL_FILE)

required = FEATURES + ["class", "recording_id"]

for name, df in [("Training", train), ("Validation", val)]:
    missing = [col for col in required if col not in df.columns]
    if missing:
        raise ValueError(f"{name} CSV missing columns: {missing}")

if train[FEATURES].isnull().any().any():
    raise ValueError("Training features contain missing values.")

if val[FEATURES].isnull().any().any():
    raise ValueError("Validation features contain missing values.")

X_train = train[FEATURES]
y_train = train["class"]

X_val = val[FEATURES]
y_val = val["class"]

print("Training rows:", len(train))
print("Validation rows:", len(val))

print("\nTraining Experiment B...")

model = RandomForestClassifier(
    n_estimators=300,
    max_depth=20,
    min_samples_split=4,
    min_samples_leaf=2,
    max_features="sqrt",
    class_weight="balanced",
    random_state=42,
    n_jobs=-1
)

model.fit(X_train, y_train)

predictions = model.predict(X_val)
probabilities = model.predict_proba(X_val)

print("\nEXPERIMENT B VALIDATION RESULTS")
print("Accuracy:", round(accuracy_score(y_val, predictions) * 100, 2), "%")
print("Macro F1:", round(f1_score(y_val, predictions, average="macro", zero_division=0) * 100, 2), "%")

print("\nCLASSIFICATION REPORT")
report = classification_report(
    y_val,
    predictions,
    labels=model.classes_,
    zero_division=0,
    output_dict=True
)
print(classification_report(
    y_val,
    predictions,
    labels=model.classes_,
    zero_division=0
))

print("\nCONFUSION MATRIX")
cm = confusion_matrix(y_val, predictions, labels=model.classes_)
print(pd.DataFrame(cm, index=model.classes_, columns=model.classes_))

OUT.mkdir(parents=True, exist_ok=True)

joblib.dump(model, OUT / "experiment_b_model.joblib")

pd.DataFrame({
    "recording_id": val["recording_id"],
    "class": y_val,
    "predicted_class": predictions
}).assign(**{
    f"prob_{cls}": probabilities[:, i]
    for i, cls in enumerate(model.classes_)
}).to_csv(OUT / "experiment_b_predictions.csv", index=False)

pd.DataFrame(report).transpose().to_csv(
    OUT / "experiment_b_classification_report.csv"
)

pd.DataFrame(
    cm,
    index=model.classes_,
    columns=model.classes_
).to_csv(OUT / "experiment_b_confusion_matrix.csv")

pd.DataFrame({
    "feature": FEATURES,
    "importance": model.feature_importances_
}).sort_values("importance", ascending=False).to_csv(
    OUT / "experiment_b_feature_importance.csv",
    index=False
)

print("\nExperiment B completed.")
print("Results saved to:", OUT)
print("V10 test data was not accessed.")

