package com.example.voyage.service;

import com.example.voyage.dto.RegisterRequest;
import com.example.voyage.dto.UpdateProfileRequest;
import com.example.voyage.dto.UserProfileDTO;
import com.example.voyage.model.User;
import com.example.voyage.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // -------------------
    // Inscription
    // -------------------
    public User register(RegisterRequest request) {
        User user = new User();
        user.setNom(request.getNom());
        user.setPrenom(request.getPrenom());
        user.setSexe(request.getSexe());
        user.setEmail(request.getEmail());
        user.setMotDePasse(passwordEncoder.encode(request.getMotDePasse()));
        return userRepository.save(user);
    }

    // -------------------
    // Login
    // -------------------
    public User login(String email, String motDePasse) throws Exception {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new Exception("Utilisateur non trouvé"));

        if (!passwordEncoder.matches(motDePasse, user.getMotDePasse())) {
            throw new Exception("Mot de passe incorrect");
        }

        return user;
    }

    // -------------------
    // Gestion du profil
    // -------------------
    public UserProfileDTO getCurrentUserProfile() {
        User user = getAuthenticatedUser();
        return new UserProfileDTO(user);
    }

    @Transactional
    public UserProfileDTO updateUserProfile(UpdateProfileRequest request) {
        User user = getAuthenticatedUser();
        
        log.info("Mise à jour du profil pour l'utilisateur: {}", user.getEmail());
        
        // Mise à jour des champs
        if (request.getNom() != null && !request.getNom().trim().isEmpty()) {
            user.setNom(request.getNom());
        }
        if (request.getPrenom() != null && !request.getPrenom().trim().isEmpty()) {
            user.setPrenom(request.getPrenom());
        }
        if (request.getSexe() != null && !request.getSexe().trim().isEmpty()) {
            user.setSexe(request.getSexe());
        }
        if (request.getNationalite() != null) {
            user.setNationalite(request.getNationalite());
        }
        if (request.getDateNaissance() != null) {
            user.setDateNaissance(request.getDateNaissance());
        }
        if (request.getTypePieceIdentite() != null) {
            user.setTypePieceIdentite(request.getTypePieceIdentite());
        }
        if (request.getNumeroPieceIdentite() != null) {
            user.setNumeroPieceIdentite(request.getNumeroPieceIdentite());
        }

        User savedUser = userRepository.save(user);
        log.info("Profil mis à jour avec succès pour: {}", user.getEmail());
        
        return new UserProfileDTO(savedUser);
    }

    private User getAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new RuntimeException("Utilisateur non authentifié");
        }

        Object principal = authentication.getPrincipal();
        String email;
        
        if (principal instanceof UserDetails) {
            email = ((UserDetails) principal).getUsername();
        } else if (principal instanceof String) {
            email = (String) principal;
        } else {
            throw new RuntimeException("Impossible de récupérer l'utilisateur authentifié");
        }

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé: " + email));
    }
}