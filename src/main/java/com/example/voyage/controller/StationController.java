package com.example.voyage.controller;  // ou controllers selon votre structure

// Vérifiez le bon package pour vos entities et repositories
import com.example.voyage.model.Station;          // ou le bon package
import com.example.voyage.repository.StationRepository; // ou le bon package

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/stations")
@CrossOrigin(origins = "http://localhost:4200")
public class StationController {

    @Autowired
    private StationRepository stationRepository;

    @GetMapping
    public List<Station> getAllStations() {
        return stationRepository.findAll();
    }
}