package com.example.voyage.controller;

import com.example.voyage.model.PasswordResetToken;
import com.example.voyage.repository.PasswordResetTokenRepository;
import com.example.voyage.repository.UserRepository;
import com.example.voyage.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class ForgotPasswordController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    @Autowired
    private EmailService emailService;

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> request) {  // ← CHANGEZ @RequestParam en @RequestBody
        String email = request.get("email");  // ← Extrait l'email du JSON
        
        // Vérifie si l'utilisateur existe
        if (userRepository.findByEmail(email).isEmpty()) {
            // Pour la sécurité, on ne révèle pas si l'email existe
            Map<String, String> response = new HashMap<>();
            response.put("message", "Si l'email existe, un lien de réinitialisation a été envoyé.");
            return ResponseEntity.ok(response);
        }

        // Génère un token unique
        String token = UUID.randomUUID().toString();

        // Crée le token avec une expiration de 15 minutes
        PasswordResetToken resetToken = new PasswordResetToken(
                token, email, LocalDateTime.now().plusMinutes(15)
        );
        tokenRepository.save(resetToken);

        // Envoie l'email
        emailService.sendPasswordResetEmail(email, token);

        Map<String, String> response = new HashMap<>();
        response.put("message", "Si l'email existe, un lien de réinitialisation a été envoyé.");
        return ResponseEntity.ok(response);
    }
}