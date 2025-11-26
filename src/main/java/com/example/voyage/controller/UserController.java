package com.example.voyage.controller;

import com.example.voyage.dto.UpdateProfileRequest;
import com.example.voyage.dto.UserProfileDTO;
import com.example.voyage.service.UserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<?> getCurrentUserProfile() {
        try {
            log.info("Récupération du profil de l'utilisateur connecté");
            UserProfileDTO userProfile = userService.getCurrentUserProfile();
            return ResponseEntity.ok(userProfile);
        } catch (RuntimeException e) {
            log.error("Erreur lors de la récupération du profil: {}", e.getMessage());
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return ResponseEntity.status(401).body(response);
        } catch (Exception e) {
            log.error("Erreur interne lors de la récupération du profil", e);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Erreur interne du serveur");
            return ResponseEntity.internalServerError().body(response);
        }
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateUserProfile(@RequestBody UpdateProfileRequest request) {
        try {
            log.info("Mise à jour du profil utilisateur");
            UserProfileDTO updatedProfile = userService.updateUserProfile(request);
            
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Profil mis à jour avec succès");
            response.put("user", updatedProfile);
            
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            log.error("Erreur lors de la mise à jour du profil: {}", e.getMessage());
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return ResponseEntity.status(401).body(response);
        } catch (Exception e) {
            log.error("Erreur interne lors de la mise à jour du profil", e);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Erreur lors de la mise à jour du profil");
            return ResponseEntity.internalServerError().body(response);
        }
    }
}