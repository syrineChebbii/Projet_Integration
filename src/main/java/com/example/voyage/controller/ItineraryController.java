package com.example.voyage.controller;

import com.example.voyage.dto.ItineraryOption;
import com.example.voyage.dto.UserPreferencesDTO;
import com.example.voyage.model.Circuit;
import com.example.voyage.model.Flight;
import com.example.voyage.model.Hotel;
import com.example.voyage.service.ItineraryAIService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class ItineraryAIController {

    private final ItineraryAIService aiService;

    public ItineraryAIController(ItineraryAIService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/suggest")
    public Map<String, Object> getSuggestions(@RequestBody UserPreferencesDTO prefs) {
        List<Flight> flights = aiService.suggestFlights(prefs);
        List<Hotel> hotels = aiService.suggestHotels(prefs);
        List<Circuit> circuits = aiService.suggestCircuits(prefs);

        return Map.of(
                "flights", flights,
                "hotels", hotels,
                "circuits", circuits
        );
    }

    @PostMapping("/top-suggestions")
    public List<ItineraryOption> getTopSuggestions(@RequestBody UserPreferencesDTO prefs) {
        return aiService.getTopItineraries(prefs, 3); // Top 3 itinéraires
    }

}
