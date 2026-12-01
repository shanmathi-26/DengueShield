from flask import Blueprint, request, jsonify
import numpy as np
import time

hotspot_bp = Blueprint('hotspot_prediction', __name__)

@hotspot_bp.route('/predict-hotspot', methods=['POST'])
def predict_hotspot():
    try:
        data = request.json
        ward_history = data.get('ward_history', [])
        
        if not ward_history:
            return jsonify({"success": False, "message": "Ward history data required"}), 400
            
        predictions = []
        
        # Advanced Time Series Forecasting using Exponential Smoothing & Weighted Factors
        alpha = 0.3  # Smoothing factor for recent cases
        beta = 0.5   # Weight for environmental risk (stagnant water + weather)

        for ward in ward_history:
            ward_id = ward.get('id')
            recent_cases = ward.get('recent_cases', 0)
            historical_avg = ward.get('historical_avg_cases', recent_cases * 0.8)  # Fallback if no history
            stagnant_reports = ward.get('stagnant_reports', 0)
            weather_multiplier = ward.get('weather_multiplier', 1.0)
            
            # Base forecast using Exponential Smoothing: F(t+1) = alpha * Y(t) + (1-alpha) * F(t)
            base_forecast = (alpha * recent_cases) + ((1 - alpha) * historical_avg)
            
            # Environmental Risk Factor: E(t) = stagnant_reports * weather_multiplier
            env_risk = stagnant_reports * weather_multiplier
            
            # Final Prediction combining baseline trend + environmental catalyst
            # We assume each stagnant report with perfect weather conditions can lead to ~0.5 cases
            predicted_cases_7d = int(base_forecast + (beta * env_risk * 0.5))
            
            # Ensure predictions don't go negative and have a slight baseline
            predicted_cases_7d = max(0, predicted_cases_7d)
            
            # Dynamically calculate risk boundaries based on standard deviation or fixed thresholds
            if predicted_cases_7d > 15:
                risk = "High"
            elif predicted_cases_7d >= 5:
                risk = "Medium"
            else:
                risk = "Low"
                
            predictions.append({
                "ward_id": ward_id,
                "ward_name": ward.get('name', f'Ward {ward_id}'),
                "current_cases": recent_cases,
                "predicted_cases_7d": predicted_cases_7d,
                "risk_level": risk,
                "lat": ward.get('latitude'),
                "lng": ward.get('longitude')
            })
            
        return jsonify({
            "success": True,
            "forecast_period": "7_days",
            "predictions": predictions
        })
        
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500
