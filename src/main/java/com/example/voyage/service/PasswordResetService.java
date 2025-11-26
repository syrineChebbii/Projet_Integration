package com.example.voyage.service;

import com.example.voyage.model.PasswordResetToken;
import com.example.voyage.model.User;
import com.example.voyage.repository.PasswordResetTokenRepository;
import com.example.voyage.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class PasswordResetService {

    @Autowired
    private PasswordResetTokenRepository tokenRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public void saveToken(String email, String token) {
        PasswordResetToken resetToken = new PasswordResetToken();
        resetToken.setEmail(email);
        resetToken.setToken(token);
        resetToken.setExpiration(LocalDateTime.now().plusMinutes(15)); // valable 15 min
        tokenRepository.save(resetToken);
    }

    public boolean isValidToken(String token) {
        return tokenRepository.findByToken(token)
                .filter(t -> t.getExpiration().isAfter(LocalDateTime.now()))
                .isPresent();
    }

    // ✅ Méthode resetPassword corrigée
    public boolean resetPassword(String token, String newPassword) {
        Optional<PasswordResetToken> tokenOpt = tokenRepository.findByToken(token);

        if (tokenOpt.isEmpty()) return false; // token non trouvé

        PasswordResetToken resetToken = tokenOpt.get();

        if (resetToken.getExpiration().isBefore(LocalDateTime.now())) {
            return false; // token expiré
        }

        // Récupère l'utilisateur correspondant
        Optional<User> userOpt = userRepository.findByEmail(resetToken.getEmail());
        if (userOpt.isEmpty()) return false;

        User user = userOpt.get();

        // Encode le mot de passe et sauvegarde
        user.setMotDePasse(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        // Supprime le token après usage
        tokenRepository.delete(resetToken);

        return true;
    }
}