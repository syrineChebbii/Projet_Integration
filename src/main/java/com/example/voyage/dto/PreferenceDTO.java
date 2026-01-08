package com.example.voyage.dto;

import com.example.voyage.model.TypeCircuit;

import java.math.BigDecimal;
import java.time.LocalDate;

public class UserPreferencesDTO {
    private BigDecimal maxBudget;          // Critère financier
    private LocalDate startDate;           // Contraintes temporelles
    private LocalDate endDate;
    private String travelType;             // Préférences voyageur (ex: confort, économique)
    private TypeCircuit circuitType;       // Type de circuit

    // Getters et Setters
    public BigDecimal getMaxBudget() { return maxBudget; }
    public void setMaxBudget(BigDecimal maxBudget) { this.maxBudget = maxBudget; }

    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }

    public LocalDate getEndDate() { return endDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }

    public String getTravelType() { return travelType; }
    public void setTravelType(String travelType) { this.travelType = travelType; }

    public TypeCircuit getCircuitType() { return circuitType; }
    public void setCircuitType(TypeCircuit circuitType) { this.circuitType = circuitType; }
}
