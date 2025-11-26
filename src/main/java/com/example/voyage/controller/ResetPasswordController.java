package com.example.voyage.controller;

import com.example.voyage.model.PasswordResetToken;
import com.example.voyage.model.User;
import com.example.voyage.repository.PasswordResetTokenRepository;
import com.example.voyage.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class ResetPasswordController {

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {  // ← CHANGEZ @RequestParam en @RequestBody
        String token = request.get("token");
        String newPassword = request.get("newPassword");

        Optional<PasswordResetToken> tokenOpt = tokenRepository.findByToken(token);

        if (tokenOpt.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "Lien invalide.");
            return ResponseEntity.badRequest().body(response);
        }

        PasswordResetToken resetToken = tokenOpt.get();

        if (resetToken.getExpiration().isBefore(LocalDateTime.now())) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "Lien expiré.");
            return ResponseEntity.badRequest().body(response);
        }

        Optional<User> userOpt = userRepository.findByEmail(resetToken.getEmail());
        if (userOpt.isEmpty()) {
            Map<String, String> response = new HashMap<>();
            response.put("message", "Utilisateur introuvable.");
            return ResponseEntity.badRequest().body(response);
        }

        User user = userOpt.get();
        user.setMotDePasse(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        tokenRepository.delete(resetToken);

        Map<String, String> response = new HashMap<>();
        response.put("message", "Mot de passe réinitialisé avec succès.");
        return ResponseEntity.ok(response);
    }
}