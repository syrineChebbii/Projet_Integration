package com.example.voyage.dto;

import lombok.Data;
import java.time.LocalDate;

import com.example.voyage.model.User;

@Data
public class UserProfileDTO {
    private Long id;
    private String nom;
    private String prenom;
    private String email;
    private String sexe;
    private String nationalite;
    private LocalDate dateNaissance;
    private String typePieceIdentite;
    private String numeroPieceIdentite;
    private LocalDate createdAt;
    private LocalDate updatedAt;

    public UserProfileDTO(User user) {
        this.id = user.getId();
        this.nom = user.getNom();
        this.prenom = user.getPrenom();
        this.email = user.getEmail();
        this.sexe = user.getSexe();
        this.nationalite = user.getNationalite();
        this.dateNaissance = user.getDateNaissance();
        this.typePieceIdentite = user.getTypePieceIdentite();
        this.numeroPieceIdentite = user.getNumeroPieceIdentite();
        this.createdAt = user.getCreatedAt();
        this.updatedAt = user.getUpdatedAt();
    }
}