import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
import joblib
import os

# Create dummy dataset for training
# Features: temperature, humidity, rainfall, water_stagnation, mosquito_density, population_density, previous_cases
def generate_synthetic_data(num_samples=1000):
    np.random.seed(42)
    
    # Generate random features
    temp = np.random.uniform(22, 38, num_samples) # 22-38 C
    humidity = np.random.uniform(40, 95, num_samples) # 40-95%
    rainfall = np.random.uniform(0, 300, num_samples) # 0-300mm
    stagnation = np.random.uniform(0, 10, num_samples) # 0-10 scale
    mosquitoes = np.random.uniform(0, 100, num_samples) # index
    population = np.random.uniform(1000, 50000, num_samples) # density
    prev_cases = np.random.randint(0, 50, num_samples)
    
    # Calculate risk score heuristic
    # Higher temp (28-32 is ideal for mosquitoes), high humidity, high rainfall, high stagnation = High Risk
    temp_risk = np.where((temp >= 26) & (temp <= 33), 2, 0)
    hum_risk = np.where(humidity > 70, 2, 0)
    rain_risk = np.where(rainfall > 50, 2, 0)
    stag_risk = np.where(stagnation > 5, 3, 0)
    
    total_score = temp_risk + hum_risk + rain_risk + stag_risk + (mosquitoes/20) + (prev_cases/10)
    
    # Assign labels based on score
    # 0 = Low, 1 = Medium, 2 = High
    labels = []
    for score in total_score:
        if score > 12:
            labels.append(2) # High
        elif score > 7:
            labels.append(1) # Medium
        else:
            labels.append(0) # Low
            
    df = pd.DataFrame({
        'temperature': temp,
        'humidity': humidity,
        'rainfall': rainfall,
        'water_stagnation': stagnation,
        'mosquito_density': mosquitoes,
        'population_density': population,
        'previous_cases': prev_cases,
        'risk_level': labels
    })
    
    return df

if __name__ == "__main__":
    print("Generating synthetic data...")
    df = generate_synthetic_data(2000)
    
    X = df.drop('risk_level', axis=1)
    y = df['risk_level']
    
    print("Training Random Forest model...")
    model = RandomForestClassifier(n_estimators=100, random_state=42, max_depth=10)
    model.fit(X, y)
    
    # Evaluate
    print(f"Training accuracy: {model.score(X, y):.4f}")
    
    # Save model
    os.makedirs('../models', exist_ok=True)
    model_path = '../models/risk_model.pkl'
    joblib.dump(model, model_path)
    print(f"Model saved to {model_path}")
