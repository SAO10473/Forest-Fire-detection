import random
import time
from ultralytics import YOLO
import numpy as np
import cv2

# Load the lightweight YOLO model
print("Loading YOLOv10n model...")
try:
    model = YOLO("yolov10n.pt")
except Exception as e:
    print(f"Warning: Could not load YOLOv10n. Ensure ultralytics is up to date. Error: {e}")
    model = None

def detect_fire():
    # Simulate an image frame
    frame = np.zeros((480, 640, 3), dtype=np.uint8)
    
    if model:
        # Run inference just to show the model is working (CPU)
        _ = model(frame, verbose=False)
    
    # Since standard COCO doesn't have 'fire', we simulate the detection result
    # In a real scenario, you'd check for the 'fire' class in the predictions
    
    # 10% chance to detect a fire in this simulated stream
    is_fire = random.random() < 0.10
    
    return {
        "fireDetected": is_fire,
        "timestamp": time.time()
    }
