package com.example.voyage.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "cars")
@Data
public class Car {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 50)
    private String brand;
    
    @Column(nullable = false, length = 50)
    private String model;
    
    @Column(nullable = false, length = 20)
    private String type; // SUV, Berline, Compact, etc.
    
    @Column(name = "year_model", nullable = false)
    private Integer yearModel;
    
    @Column(nullable = false)
    private Double price;
    
    @Column(name = "available_cars", nullable = false)
    private Integer availableCars;
    
    @Column(name = "pickup_city", nullable = false, length = 100)
    private String pickupCity;
    
    @Column(name = "dropoff_city", nullable = false, length = 100)
    private String dropoffCity;
    
    @Column(name = "image_url")
    private String imageUrl;
    
    @Column(length = 500)
    private String description;
    
    // Caractéristiques
    @Column(name = "passenger_capacity", nullable = false)
    private Integer passengerCapacity;
    
    @Column(name = "baggage_capacity", nullable = false)
    private Integer baggageCapacity;
    
    @Column(name = "fuel_type", nullable = false, length = 20)
    private String fuelType; // Essence, Diesel, Électrique, Hybride
    
    @Column(name = "transmission", nullable = false, length = 20)
    private String transmission; // Manuel, Automatique
    
    @Column(name = "air_conditioning")
    private Boolean airConditioning = true;
    
    @Column(name = "unlimited_mileage")
    private Boolean unlimitedMileage = true;
}