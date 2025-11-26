package com.example.voyage.service;

import com.example.voyage.dto.CarResponseDTO;
import com.example.voyage.dto.CarSearchRequestDTO;
import com.example.voyage.model.Car;
import com.example.voyage.repository.CarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CarService {
    
    private final CarRepository carRepository;
    
    public List<CarResponseDTO> getAllCars() {
        try {
            System.out.println("🚗 Récupération de toutes les voitures...");
            List<Car> cars = carRepository.findAll();
            System.out.println("✅ " + cars.size() + " voitures trouvées");
            
            return cars.stream()
                    .map(CarResponseDTO::fromEntity)
                    .collect(Collectors.toList());
                    
        } catch (Exception e) {
            System.err.println("❌ Erreur lors de la récupération des voitures: " + e.getMessage());
            throw new RuntimeException("Erreur service voitures: " + e.getMessage(), e);
        }
    }
    
    public List<CarResponseDTO> searchCars(CarSearchRequestDTO searchRequest) {
        try {
            System.out.println("🔍 Recherche voitures: " + searchRequest.getSearchSummary());
            
            List<Car> cars;
            
            if (searchRequest.getPassengers() != null && searchRequest.getCarType() != null) {
                // Recherche avec filtres
                cars = carRepository.findAvailableCarsWithFilters(
                    searchRequest.getPickupCity(),
                    searchRequest.getDropoffCity(),
                    searchRequest.getCarsNeeded(),
                    searchRequest.getPassengers(),
                    searchRequest.getCarType()
                );
            } else {
                // Recherche basique
                cars = carRepository.findAvailableCars(
                    searchRequest.getPickupCity(),
                    searchRequest.getDropoffCity(),
                    searchRequest.getCarsNeeded()
                );
            }
            
            System.out.println("✅ " + cars.size() + " voitures trouvées");
            
            // Log des voitures trouvées
            for (Car car : cars) {
                System.out.println("🚗 " + car.getBrand() + " " + car.getModel() + 
                    " - " + car.getPrice() + "€/jour - " + car.getAvailableCars() + " disponible(s)");
            }
            
            return cars.stream()
                    .map(CarResponseDTO::fromEntity)
                    .collect(Collectors.toList());
                    
        } catch (Exception e) {
            System.err.println("❌ Erreur recherche voitures: " + e.getMessage());
            throw new RuntimeException("Erreur recherche voitures: " + e.getMessage(), e);
        }
    }
    
    public Car getCarById(Long id) {
        return carRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Voiture non trouvée avec l'ID: " + id));
    }
}