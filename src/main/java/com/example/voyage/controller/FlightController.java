package com.example.voyage.controller;

import com.example.voyage.dto.FlightDTO;
import com.example.voyage.service.FlightService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/flights")
@CrossOrigin(origins = "http://localhost:4200")
public class FlightController {
    
    @Autowired
    private FlightService flightService;
    
    @GetMapping("/search")
    public ResponseEntity<List<FlightDTO>> searchFlights(
            @RequestParam String from,
            @RequestParam String to,
            @RequestParam String departureDate,
            @RequestParam(required = false) String returnDate,
            @RequestParam String passengers,
            @RequestParam(required = false) String roundTrip,
            @RequestParam(required = false) String oneWay,
            @RequestParam(required = false) String multiDestination,
            @RequestParam(required = false) String directOnly) {
        
        try {
            System.out.println("🎯 ===== NOUVELLE RECHERCHE DE VOLS =====");
            System.out.println("📍 De: " + from);
            System.out.println("📍 À: " + to);
            System.out.println("📅 Date de départ: " + departureDate);
            System.out.println("📅 Date de retour: " + returnDate);
            System.out.println("👥 Passagers: " + passengers);
            System.out.println("🔄 Aller-retour: " + roundTrip);
            System.out.println("➡️ Aller simple: " + oneWay);
            
            // Convertir les paramètres
            LocalDate parsedDepartureDate = LocalDate.parse(departureDate);
            int passengerCount = extractPassengerCount(passengers);
            
            // Appel DIRECT au service (PAS de mock)
            List<FlightDTO> flights = flightService.searchFlights(from, to, parsedDepartureDate, passengerCount);
            
            System.out.println("✅ RECHERCHE TERMINÉE: " + flights.size() + " vols trouvés en base de données");
            System.out.println("🎯 ======================================");
            
            return ResponseEntity.ok(flights);
            
        } catch (Exception e) {
            System.err.println("❌ ERREUR LORS DE LA RECHERCHE: " + e.getMessage());
            e.printStackTrace();
            
            // Retourner une liste vide plutôt que des données mockées
            return ResponseEntity.ok(List.of());
        }
    }
    
    // Méthode pour extraire le nombre de passagers
    private int extractPassengerCount(String passengers) {
        try {
            // Si c'est un nombre direct
            if (passengers.matches("\\d+")) {
                return Integer.parseInt(passengers);
            }
            // Si c'est au format "adults-1"
            if (passengers.startsWith("adults-")) {
                return Integer.parseInt(passengers.substring(7));
            }
            // Par défaut, 1 passager
            return 1;
        } catch (Exception e) {
            System.out.println("⚠️ Impossible de parser les passagers: " + passengers + ", utilisation de 1 par défaut");
            return 1;
        }
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<FlightDTO> getFlightById(@PathVariable Long id) {
        try {
            FlightDTO flight = flightService.getFlightById(id);
            return ResponseEntity.ok(flight);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("API Flights fonctionne avec la base de données !");
    }
    
    @GetMapping("/all")
    public ResponseEntity<List<FlightDTO>> getAllFlights() {
        try {
            List<FlightDTO> flights = flightService.getAllFlights();
            return ResponseEntity.ok(flights);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
    
    // SUPPRIMER toutes les méthodes createMockFlights et createMockFlightDTO
    // SUPPRIMER l'endpoint /search-mock
}