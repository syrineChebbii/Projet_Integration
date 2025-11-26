package com.example.voyage.dto;

import lombok.Data;
import jakarta.validation.constraints.*;

@Data
public class BookingRequestDTO {
    @NotNull(message = "L'ID du train est obligatoire")
    private Long trainId;
    
    @NotBlank(message = "La date de voyage est obligatoire")
    private String travelDate;
    
    @NotNull(message = "Le nombre de passagers est obligatoire")
    @Min(value = 1, message = "Le nombre de passagers doit être au moins 1")
    private Integer passengers;
    
    @NotBlank(message = "La classe de voyage est obligatoire")
    private String travelClass;
    
    @NotBlank(message = "Le nom du passager est obligatoire")
    private String passengerName;
    
    @NotBlank(message = "L'email du passager est obligatoire")
    @Email(message = "L'email doit être valide")
    private String passengerEmail;
}