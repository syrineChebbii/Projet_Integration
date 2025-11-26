package com.example.voyage.controller;

import com.example.voyage.dto.CarResponseDTO;
import com.example.voyage.dto.CarSearchRequestDTO;
import com.example.voyage.service.CarService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cars")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class CarController {
    
    private final CarService carService;
    
    // Endpoint de test
    @GetMapping("/test")
    public String test() {
        return "🚗 Cars API is working!";
    }
    
    // Récupérer toutes les voitures
    @GetMapping
    public ResponseEntity<?> getAllCars() {
        try {
            System.out.println("🎯 Requête toutes les voitures");
            List<CarResponseDTO> cars = carService.getAllCars();
            return ResponseEntity.ok(cars);
            
        } catch (Exception e) {
            System.err.println("❌ Erreur récupération voitures: " + e.getMessage());
            
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", e.getMessage());
            errorResponse.put("type", e.getClass().getSimpleName());
            
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }
    
    // Recherche de voitures
    @PostMapping("/search")
    public ResponseEntity<?> searchCars(@Valid @RequestBody CarSearchRequestDTO searchRequest) {
        try {
            System.out.println("🎯 Recherche voitures reçue: " + searchRequest.getSearchSummary());
            
            List<CarResponseDTO> cars = carService.searchCars(searchRequest);
            return ResponseEntity.ok(cars);
            
        } catch (Exception e) {
            System.err.println("❌ Erreur recherche voitures: " + e.getMessage());
            e.printStackTrace();
            
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("error", e.getMessage());
            errorResponse.put("type", e.getClass().getSimpleName());
            errorResponse.put("message", "Erreur lors de la recherche de voitures");
            
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }
    
    // Récupérer une voiture par ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getCarById(@PathVariable Long id) {
        try {
            System.out.println("🎯 Requête voiture ID: " + id);
            CarResponseDTO car = CarResponseDTO.fromEntity(carService.getCarById(id));
            return ResponseEntity.ok(car);
            
        } catch (Exception e) {
            System.err.println("❌ Erreur voiture " + id + ": " + e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
}