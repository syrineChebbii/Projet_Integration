package com.example.voyage.controller;

import com.example.voyage.dto.SearchRequestDTO;
import com.example.voyage.dto.TrainResponseDTO;
import com.example.voyage.service.TrainService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/trains")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")  // ← CORRECTION : Remplacez "*" par l'URL spécifique
public class TrainController {
    
    private final TrainService trainService;
    
    // Endpoint de test simple
    @GetMapping("/test")
    public String test() {
        return "🚆 Trains API is working!";
    }
    
    // Version ultra-simplifiée pour déboguer
    @GetMapping("/simple")
    public ResponseEntity<?> getTrainsSimple() {
        try {
            System.out.println("=== DÉBUT getTrainsSimple ===");
            
            // Essayer de récupérer les trains
            List<TrainResponseDTO> trains = trainService.getAllTrains();
            
            System.out.println("✅ Trains récupérés avec succès: " + trains.size());
            return ResponseEntity.ok(trains);
            
        } catch (Exception e) {
            System.err.println("❌ ERREUR CRITIQUE dans getTrainsSimple:");
            e.printStackTrace();
            
            // Retourner l'erreur en détail
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", e.getMessage());
            errorResponse.put("type", e.getClass().getSimpleName());
            errorResponse.put("message", "Erreur lors de la récupération des trains");
            
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }
    
    @GetMapping
    public ResponseEntity<?> getAllTrains() {
        return getTrainsSimple(); // Utiliser la version débogage
    }
    
    // AJOUTEZ CET ENDPOINT POUR LA RECHERCHE
    @PostMapping("/search")
    public ResponseEntity<?> searchTrains(@Valid @RequestBody SearchRequestDTO searchRequest) {
        try {
            System.out.println("🎯 Recherche reçue: " + searchRequest.getFrom() + " -> " + searchRequest.getTo() + ", passagers: " + searchRequest.getPassengers());
            
            List<TrainResponseDTO> trains = trainService.searchTrains(searchRequest);
            return ResponseEntity.ok(trains);
            
        } catch (Exception e) {
            System.err.println("❌ Erreur recherche: " + e.getMessage());
            e.printStackTrace();
            
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", e.getMessage());
            errorResponse.put("type", e.getClass().getSimpleName());
            errorResponse.put("message", "Erreur lors de la recherche des trains");
            
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }
}