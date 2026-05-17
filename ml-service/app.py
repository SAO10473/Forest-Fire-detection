from flask import Flask, jsonify
from flask_cors import CORS
import os
from twilio.rest import Client
from dotenv import load_dotenv
from detection import detect_fire
from prediction import get_weather_and_risk

load_dotenv(dotenv_path='../.env')

app = Flask(__name__)
CORS(app)

mock_events = []

@app.route('/api/dashboard/latest', methods=['GET'])
def get_dashboard_latest():
    # Generate a new mock event every time to simulate polling
    status = get_status().get_json()
    
    import random
    lat = 15.8
    lon = 78.8
    
    event = {
        "fireDetected": status["fireDetected"],
        "riskIndex": status["riskIndex"],
        "temperature": status["temperature"],
        "humidity": status["humidity"],
        "windSpeed": status["windSpeed"],
        "latitude": lat,
        "longitude": lon,
        "timestamp": status["timestamp"] * 1000, # JS expects ms
        "alertSent": status["riskIndex"] > 0.8 or status["fireDetected"]
    }
    
    mock_events.insert(0, event)
    if len(mock_events) > 10:
        mock_events.pop()
        
    return jsonify(mock_events)

@app.route('/status', methods=['GET'])
def get_status():
    # Get fire detection result
    detection_res = detect_fire()
    
    # Get weather and risk prediction
    risk_res = get_weather_and_risk()
    
    # Combine results
    response = {
        "id": "mock-id-123",
        "fireDetected": detection_res["fireDetected"],
        "confidence": detection_res.get("confidence", 0.95),
        "riskIndex": risk_res["riskIndex"],
        "temperature": risk_res["temperature"],
        "humidity": risk_res["humidity"],
        "windSpeed": risk_res["windSpeed"],
        "latitude": 15.8,
        "longitude": 78.8,
        "timestamp": detection_res["timestamp"]
    }
    
    # Send Twilio SMS if high risk or fire
    if response["fireDetected"] or response["riskIndex"] > 0.8:
        try:
            account_sid = os.environ.get('TWILIO_ACCOUNT_SID')
            auth_token = os.environ.get('TWILIO_AUTH_TOKEN')
            twilio_number = os.environ.get('TWILIO_PHONE_NUMBER')
            personal_number = os.environ.get('PERSONAL_PHONE_NUMBER')
            
            if account_sid and auth_token and personal_number:
                client = Client(account_sid, auth_token)
                msg_body = f"🔥 FOREST SENTINEL ALERT 🔥\nFire Detected: {response['fireDetected']}\nRisk Index: {response['riskIndex']*100:.1f}%\nLocation: Lat 15.8, Lon 78.8"
                message = client.messages.create(
                    body=msg_body,
                    from_=twilio_number,
                    to=personal_number
                )
                print(f"SMS sent successfully: {message.sid}")
        except Exception as e:
            print(f"Failed to send SMS: {e}")
    
    return jsonify(response)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
