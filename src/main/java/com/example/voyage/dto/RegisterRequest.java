package com.example.voyage.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class RegisterRequest {
    private String nom;
    private String prenom;
    private String sexe;
    private String email;
    private String motDePasse;
    private String nationalite;
    private LocalDate dateNaissance;
    private String typePieceIdentite;
    private String numeroPieceIdentite;
}