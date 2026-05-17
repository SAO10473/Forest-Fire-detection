package com.forest.sentinel.service;

import com.forest.sentinel.entity.FireEvent;
import com.forest.sentinel.repository.FireEventRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.Map;

@Service
public class MLPollingService {

    private static final Logger logger = LoggerFactory.getLogger(MLPollingService.class);

    private final FireEventRepository repository;
    private final RestTemplate restTemplate;
    private final TwilioService twilioService;

    @Value("${ml.service.url}")
    private String mlServiceUrl;

    public MLPollingService(FireEventRepository repository, TwilioService twilioService) {
        this.repository = repository;
        this.twilioService = twilioService;
        this.restTemplate = new RestTemplate();
    }

    @Scheduled(fixedRate = 10000) // Poll every 10 seconds for demo purposes
    public void pollMLService() {
        try {
            logger.info("Polling ML service at {}", mlServiceUrl);
            Map<String, Object> response = restTemplate.getForObject(mlServiceUrl + "/status", Map.class);
            
            if (response != null) {
                boolean fireDetected = (Boolean) response.getOrDefault("fireDetected", false);
                double riskIndex = ((Number) response.getOrDefault("riskIndex", 0.0)).doubleValue();
                double temperature = ((Number) response.getOrDefault("temperature", 25.0)).doubleValue();
                double humidity = ((Number) response.getOrDefault("humidity", 50.0)).doubleValue();
                double windSpeed = ((Number) response.getOrDefault("windSpeed", 10.0)).doubleValue();
                
                // Simulated location (Nallamala Forest)
                double lat = 15.8;
                double lon = 78.8;

                FireEvent event = new FireEvent();
                event.setFireDetected(fireDetected);
                event.setRiskIndex(riskIndex);
                event.setTemperature(temperature);
                event.setHumidity(humidity);
                event.setWindSpeed(windSpeed);
                event.setLatitude(lat);
                event.setLongitude(lon);
                event.setTimestamp(LocalDateTime.now());
                event.setAlertSent(false);

                if (riskIndex >= 0.8) {
                    logger.warn("HIGH PRIORITY ALERT! Fire Detected: {}, Risk Index: {}", fireDetected, riskIndex);
                    String message = String.format("🔥 FOREST SENTINEL ALERT 🔥\nFire Detected: %b\nRisk Index: %.2f%%\nLocation: Lat %.4f, Lon %.4f",
                            fireDetected, riskIndex * 100, lat, lon);
                    twilioService.sendEmergencyAlert(message);
                    event.setAlertSent(true);
                }

                repository.save(event);
            }
        } catch (Exception e) {
            logger.error("Error polling ML service: {}", e.getMessage());
        }
    }
}
