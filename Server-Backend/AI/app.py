from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Input(BaseModel):
    issue: str
    description: str

@app.post("/predict")
def predict(data: Input):

    issue = data.issue.lower()
    desc = data.description.lower()

    # Basic AI logic
    if "broken" in desc or "damaged" in issue:
        return {
            "decision": "APPROVED",
            "confidence": 0.9,
            "fraud_score": 20
        }

    elif "missing" in issue:
        return {
            "decision": "REVIEW",
            "confidence": 0.6,
            "fraud_score": 50
        }

    else:
        return {
            "decision": "REJECTED",
            "confidence": 0.85,
            "fraud_score": 80
        }