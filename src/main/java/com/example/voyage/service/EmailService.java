package com.example.voyage.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    // Méthode générique
    public void sendEmail(String to, String subject, String text) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("rihabchourou55@gmail.com"); // ton adresse Gmail
        message.setTo(to);
        message.setSubject(subject);
        message.setText(text);
        mailSender.send(message);
    }

    // 💌 Méthode spécifique pour le reset de mot de passe
    public void sendPasswordResetEmail(String to, String token) {
        String resetLink = "http://localhost:4200/reset-password?token=" + token; // lien Angular
        String subject = "Réinitialisation de votre mot de passe";
        String text = "Bonjour,\n\nCliquez sur le lien suivant pour réinitialiser votre mot de passe :\n"
                + resetLink + "\n\nSi vous n'avez pas demandé de réinitialisation, ignorez cet e-mail.";

        sendEmail(to, subject, text);
    }
}