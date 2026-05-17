import random
import pandas as pd
import xgboost as xgb
import numpy as np

# We'll train a dummy XGBoost model for demonstration purposes
def train_dummy_model():
    # Simulate some data: High temp, low humidity, high wind = High Risk
    np.random.seed(42)
    temp = np.random.uniform(20, 45, 1000)
    humidity = np.random.uniform(10, 80, 1000)
    wind = np.random.uniform(0, 30, 1000)
    
    # Simple logic for target
    risk = (temp / 45) * 0.4 + (1 - humidity / 80) * 0.4 + (wind / 30) * 0.2
    
    X = pd.DataFrame({'temperature': temp, 'humidity': humidity, 'windSpeed': wind})
    y = risk
    
    model = xgb.XGBRegressor(objective='reg:squarederror', n_estimators=10, max_depth=3)
    model.fit(X, y)
    return model

dummy_model = train_dummy_model()

import os
import requests
from dotenv import load_dotenv

# Load environment variables from the parent directory where .env is located
load_dotenv(dotenv_path='../.env')

def get_weather_and_risk():
    api_key = os.getenv('WEATHER_API_KEY')
    lat = 15.8
    lon = 78.8
    
    # Default to simulated data if API fails or key is missing
    temp = random.uniform(25.0, 42.0)
    humidity = random.uniform(15.0, 60.0)
    wind_speed = random.uniform(5.0, 25.0)
    
    if api_key:
        try:
            url = f"https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={api_key}&units=metric"
            response = requests.get(url)
            if response.status_code == 200:
                data = response.json()
                temp = data['main']['temp']
                humidity = data['main']['humidity']
                # Convert wind speed from m/s to km/h
                wind_speed = data['wind']['speed'] * 3.6
        except Exception as e:
            print(f"Error fetching weather data: {e}")
            
    X_new = pd.DataFrame({'temperature': [temp], 'humidity': [humidity], 'windSpeed': [wind_speed]})
    
    risk_index = dummy_model.predict(X_new)[0]
    
    # Clip risk index between 0.0 and 1.0
    risk_index = max(0.0, min(1.0, float(risk_index)))
    
    return {
        "temperature": round(temp, 2),
        "humidity": round(humidity, 2),
        "windSpeed": round(wind_speed, 2),
        "riskIndex": round(risk_index, 3)
    }
