from flask import Flask, request, jsonify
from flask_cors import CORS
import re
from datetime import datetime

app = Flask(__name__)
CORS(app)

HIGH_FRAUD_KEYWORDS = [
    'refund','money back','fake','scam','fraud','never received',
    'not delivered','duplicate','false','lie','cheated','stolen',
    'wrong address','missing','disappeared','lost','empty box',
]

MEDIUM_FRAUD_KEYWORDS = [
    'damaged','broken','missing parts','incomplete','different',
    'not working','defective','wrong item','not as described',
]

URGENT_KEYWORDS = [
    'urgent','immediately','asap','emergency','critical','serious',
]

def extract_features(data):
    desc = (data.get('description') or '').lower()
    complaint_type = (data.get('complaint_type') or '').lower()
    status = (data.get('status') or 'pending').lower()
    urgency = (data.get('urgency') or 'normal').lower()

    high_hits = sum(1 for kw in HIGH_FRAUD_KEYWORDS if kw in desc)
    medium_hits = sum(1 for kw in MEDIUM_FRAUD_KEYWORDS if kw in desc)
    urgent_hits = sum(1 for kw in URGENT_KEYWORDS if kw in desc)

    desc_len = len(desc)
    word_count = len(desc.split())
    exclamation_cnt = desc.count('!')
    caps_ratio = sum(1 for c in (data.get('description') or '') if c.isupper()) / max(len(desc), 1)
    has_numbers = 1 if re.search(r'\d', desc) else 0

    return {
        'high_fraud_keywords': high_hits,
        'medium_fraud_keywords': medium_hits,
        'urgent_keywords': urgent_hits,
        'description_length': desc_len,
        'word_count': word_count,
        'exclamation_count': exclamation_cnt,
        'caps_ratio': round(caps_ratio, 3),
        'has_numbers': has_numbers,
    }

def compute_score(f):
    score = 0

    score += min(f['high_fraud_keywords'] * 12, 36)
    score += min(f['medium_fraud_keywords'] * 6, 18)
    score += min(f['urgent_keywords'] * 4, 8)

    if f['description_length'] < 10:
        score += 10

    score += min(f['exclamation_count'] * 3, 9)

    if f['caps_ratio'] > 0.3:
        score += 7

    score += f['has_numbers'] * 2

    return min(max(score, 0), 100)

def risk(score):
    if score >= 70:
        return "critical"
    elif score >= 45:
        return "high"
    elif score >= 20:
        return "medium"
    return "low"

def recommendation(score):
    if score >= 70:
        return "REJECT"
    elif score >= 45:
        return "ESCALATE"
    elif score >= 20:
        return "REVIEW"
    return "APPROVE"

@app.route('/analyze', methods=['POST'])
def analyze():
    try:
        data = request.get_json()

        if not data or not data.get('description'):
            return jsonify({'error': 'description required'}), 400

        features = extract_features(data)
        score = compute_score(features)

        return jsonify({
            "fraud_score": score,
            "risk_level": risk(score),
            "recommendation": recommendation(score),
            "features": features,
            "analyzed_at": datetime.now().isoformat()
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/health')
def health():
    return jsonify({"status": "ok"})

if __name__ == '__main__':
    print("🚀 Fraud service running on http://localhost:8000")
    app.run(host='0.0.0.0', port=8000, debug=True)