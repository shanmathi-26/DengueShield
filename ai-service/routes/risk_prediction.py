from flask import Blueprint, request, jsonify
import numpy as np
import joblib
import os

risk_bp = Blueprint('risk_prediction', __name__)

MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'models', 'risk_model.pkl')
model = None

# Load model dynamically when requested
def load_model():
    global model
    if model is None and os.path.exists(MODEL_PATH):
        model = joblib.load(MODEL_PATH)
    return model

@risk_bp.route('/predict-risk', methods=['POST'])
def predict_risk():
    try:
        data = request.json
        
        # Extract features
        features = [
            float(data.get('temperature', 28.0)),
            float(data.get('humidity', 65.0)),
            float(data.get('rainfall', 10.0)),
            float(data.get('water_stagnation', 2.0)),
            float(data.get('mosquito_density', 15.0)),
            float(data.get('population_density', 5000.0)),
            float(data.get('previous_cases', 0.0))
        ]
        
        # Load model or fallback to heuristic
        rf_model = load_model()
        
        risk_labels = ['Low', 'Medium', 'High']
        
        if rf_model:
            # Model prediction
            pred_class = rf_model.predict([features])[0]
            pred_probs = rf_model.predict_proba([features])[0]
            
            risk = risk_labels[pred_class]
            prob = float(pred_probs[pred_class] * 100)
            
            # Feature importance for Explainable AI
            importances = rf_model.feature_importances_
            feature_names = ['Temperature', 'Humidity', 'Rainfall', 'Water Stagnation', 'Mosquito Density', 'Population Density', 'Previous Cases']
            
            # Pair and sort
            feat_imp = sorted(zip(feature_names, importances), key=lambda x: x[1], reverse=True)
            explanation = [{"feature": f, "importance": round(float(imp)*100, 2)} for f, imp in feat_imp]
            
        else:
            # Advanced Non-linear Compounding Heuristic (when ML model is missing)
            # Normalizing features based on theoretical max/danger thresholds
            temp_norm = min(max((features[0] - 25) / 10, 0), 1)  # Dengue thrives 25-35C
            humid_norm = min(max((features[1] - 50) / 50, 0), 1) # High humidity > 50%
            rain_norm = min(features[2] / 100, 1) # Heavy rainfall
            stag_norm = min(features[3] / 10, 1) # Stagnant water points
            mosq_norm = min(features[4] / 50, 1) # Mosquito density
            pop_norm = min(features[5] / 20000, 1) # Population density
            prev_norm = min(features[6] / 100, 1) # Previous cases
            
            # Weighted epidemiological risk score
            # Stagnant water and Mosquito density are highly compounded
            base_risk = (temp_norm * 0.1) + (humid_norm * 0.1) + (rain_norm * 0.1)
            catalyst_risk = (stag_norm * 0.3) + (mosq_norm * 0.3)
            spread_risk = (pop_norm * 0.05) + (prev_norm * 0.05)
            
            # Compounding effect: if catalyst is high, base risk amplifies
            score = base_risk + catalyst_risk + (catalyst_risk * base_risk) + spread_risk
            
            if score > 0.65:
                risk = "High"
                prob = min(99.0, 70 + (score * 20))
            elif score > 0.35:
                risk = "Medium"
                prob = min(69.0, 40 + (score * 20))
            else:
                risk = "Low"
                prob = max(5.0, score * 40)
            
            explanation = [
                {"feature": "Water Stagnation", "importance": 35.0},
                {"feature": "Mosquito Density", "importance": 25.0},
                {"feature": "Rainfall", "importance": 20.0}
            ]

        # Recommendations based on risk
        recs = {
            "High": "Immediate inspection required. Organize fogging and community clean-up.",
            "Medium": "Schedule regular inspection within 3 days. Send advisory to residents.",
            "Low": "Standard monitoring. No immediate action required."
        }
        
        return jsonify({
            "success": True,
            "risk": risk,
            "probability": round(prob, 2),
            "recommendation": recs[risk],
            "explanation": explanation
        })
        
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500
