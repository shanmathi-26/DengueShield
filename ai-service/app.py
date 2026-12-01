from flask import Flask, jsonify, request
from flask_cors import CORS
import os
import json

app = Flask(__name__)
CORS(app)

# Ensure models directory exists
os.makedirs('models', exist_ok=True)
os.makedirs('uploads', exist_ok=True)

# Import routes (will add these progressively)
from routes.risk_prediction import risk_bp
from routes.hotspot_prediction import hotspot_bp
from routes.route_optimization import route_bp

# Register blueprints
app.register_blueprint(risk_bp, url_prefix='/api/ai')
app.register_blueprint(hotspot_bp, url_prefix='/api/ai')
app.register_blueprint(route_bp, url_prefix='/api/ai')

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "service": "DengueShield AI Microservice"})

if __name__ == '__main__':
    print("Starting DengueShield AI Service on port 5001...")
    app.run(host='0.0.0.0', port=5001, debug=True)
