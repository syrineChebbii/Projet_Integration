package com.example.voyage.controller;

import com.example.voyage.dto.LoginRequest;
import com.example.voyage.dto.RegisterRequest;
import com.example.voyage.model.User;
import com.example.voyage.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterRequest request) {
        try {
            User user = userService.register(request);
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest request) {
        try {
        User user = userService.login(request.getEmail(), request.getMotDePasse());
        return ResponseEntity.ok(user);
        } catch (Exception e) {
        return ResponseEntity.status(401).body(e.getMessage());
    }
}
    
}