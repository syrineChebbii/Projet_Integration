package com.example.voyage.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Min;
import lombok.Data;

@Data
public class SearchRequestDTO {
    @NotBlank(message = "La gare de départ est obligatoire")
    private String from;
    
    @NotBlank(message = "La gare d'arrivée est obligatoire")
    private String to;
    
    @NotNull(message = "Le nombre de passagers est obligatoire")
    @Min(value = 1, message = "Le nombre de passagers doit être au moins 1")
    private Integer passengers;
    
    private String date;
}