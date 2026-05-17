package com.forest.sentinel.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
public class FireEvent {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private boolean fireDetected;
    private double riskIndex;
    
    // Simulated location for demo
    private double latitude;
    private double longitude;
    
    private double temperature;
    private double humidity;
    private double windSpeed;

    private LocalDateTime timestamp;
    private boolean alertSent;
}
