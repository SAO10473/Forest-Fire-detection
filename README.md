AI-Driven Fire Detection & Predictive Alerting System
🌳 Overview
Forest Sentinel is a proactive, AI-driven forest fire detection and predictive alerting system developed as part of the CPDT Project at VNRVJIET.

Designed specifically to address the vulnerabilities of regions like the Nallamala Forest, this system shifts the paradigm of fire management from reactive containment to proactive prevention. By combining predictive environmental analysis with real-time alerting, Forest Sentinel aims to reduce detection-to-response times from hours to minutes, safeguarding biodiversity, carbon sinks, and human life.

🎯 Problem Statement
Wildfires cause irreversible ecological and economic damage. Current detection methods are often insufficient due to:

Late Detection: Reliance on human observation means fires are often spotted only after significant spread.

Poor Visibility: Dense canopies and difficult terrain obscure early smoke plumes.

Communication Lags: Remote forest beats lack the high-bandwidth internet required for complex monitoring applications.

The Solution: A localized, multi-channel predictive system that assesses ignition risk before a fire starts and provides low-latency SMS alerts to rangers in the field.

✨ Key Features
Predictive Risk Assessment: Dynamically calculates a "Fire Risk Index" based on live telemetry (Temperature, Humidity, Wind Speed).

Low-Bandwidth Alerting: Dispatches immediate SMS alerts via the Twilio API to rangers when critical risk thresholds are crossed, ensuring delivery even in weak 2G/3G signal areas.

Real-time Dashboard: A React-based command center interface visualizing risk levels and system status.

Scalable Architecture: A robust microservices design separating AI computation from backend alerting logic.

Edge-Ready Vision (PoC): Backend integration of the YOLOv10 object detection model, ready to process RTSP camera feeds for real-time smoke identification.

🏗️ System Architecture
The project utilizes a three-tier microservices architecture:

AI Engine (Python/Flask): * Ingests live data from the OpenWeather API.

Executes an XGBoost model to calculate the Fire Risk Index.

Houses the YOLOv10 model for visual smoke detection (Proof of Concept).

Controller (Java Spring Boot): * Manages system logic and polls the AI engine for risk scores.

Evaluates scores against safety thresholds.

Triggers the Twilio SMS gateway for critical alerts.

Visualization (React/Vite): * Provides a responsive UI for control room monitoring.

The Fire Risk Index Logic
The system evaluates environmental conditions using the following weighted factors:

Temperature (25%)

Relative Humidity (20%)

Vegetation Dryness/NDVI (25%)

Wind Speed (15%)

Historical Fire Frequency (15%)

💻 Tech Stack
Machine Learning: Python, scikit-learn, XGBoost

Deep Learning (Vision): Ultralytics YOLOv10

Backend Server: Java, Spring Boot, Maven

Frontend UI: React, Vite, Tailwind CSS (or applicable CSS framework)

APIs & Integrations: OpenWeather API, Twilio API

🚀 Setup and Installation
Prerequisites
Python 3.8+

Java 17+ and Maven

Node.js and npm

1. AI Engine (Python)
Bash
cd ml-service
# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the Flask server
python app.py
2. Backend Controller (Java)
Bash
cd backend
# Build the project
mvn clean install

# Run the Spring Boot application
mvn spring-boot:run
3. Frontend Dashboard (React)
Bash
cd frontend
# Install dependencies
npm install

# Start the development server
npm run dev


🔐 Environment Variables
You will need to configure the following environment variables. Create a .env file in the appropriate directories (e.g., ml-service for weather, backend for Twilio).

WEATHER_API_KEY (OpenWeatherMap)

TWILIO_ACCOUNT_SID

TWILIO_AUTH_TOKEN

TWILIO_PHONE_NUMBER

DESTINATION_PHONE_NUMBER