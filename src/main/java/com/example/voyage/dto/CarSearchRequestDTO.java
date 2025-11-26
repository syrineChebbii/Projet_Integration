package com.example.voyage.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CarSearchRequestDTO {
    @NotBlank(message = "La ville de prise en charge est obligatoire")
    private String pickupCity;
    
    @NotBlank(message = "La ville de restitution est obligatoire")
    private String dropoffCity;
    
    @NotBlank(message = "La date de prise en charge est obligatoire")
    private String pickupDate;
    
    @NotBlank(message = "La date de restitution est obligatoire")
    private String dropoffDate;
    
    @NotNull(message = "Le nombre de voitures est obligatoire")
    private Integer carsNeeded = 1;
    
    private Integer passengers;
    private String carType;
    
    // Getters pour les logs
    public String getSearchSummary() {
        return pickupCity + " → " + dropoffCity + " (" + carsNeeded + " voiture(s))";
    }
}