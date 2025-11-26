package com.example.voyage.service;

import com.example.voyage.dto.SearchRequestDTO;
import com.example.voyage.dto.TrainResponseDTO;
import com.example.voyage.model.Train;
import com.example.voyage.repository.TrainRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TrainService {

    private final TrainRepository trainRepository;

    public List<TrainResponseDTO> getAllTrains() {
        try {
            System.out.println("=== DÉBUT getAllTrains Service ===");
            
            // CORRECTION : Utilisez findAllWithStations() au lieu de findAll()
            System.out.println("📦 Récupération des trains avec stations...");
            List<Train> trains = trainRepository.findAllWithStations();
            System.out.println("✅ " + trains.size() + " trains trouvés en base");
            
            // Log détaillé
            for (Train train : trains) {
                System.out.println("🚆 Train " + train.getNumber() + 
                    " - Départ: " + (train.getDepartureStation() != null ? train.getDepartureStation().getName() : "NULL") +
                    " - Arrivée: " + (train.getArrivalStation() != null ? train.getArrivalStation().getName() : "NULL"));
            }
            
            List<TrainResponseDTO> result = trains.stream()
                    .map(TrainResponseDTO::convertToDTO)
                    .collect(Collectors.toList());
            
            System.out.println("✅ Conversion réussie, " + result.size() + " DTO créés");
            System.out.println("=== FIN getAllTrains Service ===");
            
            return result;

        } catch (Exception e) {
            System.err.println("❌ ERREUR dans getAllTrains Service:");
            e.printStackTrace();
            throw new RuntimeException("Erreur lors de la récupération des trains : " + e.getMessage(), e);
        }
    }

    // AJOUTEZ CETTE MÉTHODE POUR LA RECHERCHE
    public List<TrainResponseDTO> searchTrains(SearchRequestDTO searchRequest) {
        try {
            System.out.println("🔍 Service recherche: " + searchRequest.getFrom() + " -> " + searchRequest.getTo() + ", passagers: " + searchRequest.getPassengers());
            
            List<Train> trains = trainRepository.findAvailableTrains(
                searchRequest.getFrom(), 
                searchRequest.getTo(), 
                searchRequest.getPassengers()
            );
            
            System.out.println("✅ " + trains.size() + " trains trouvés pour " + searchRequest.getFrom() + " -> " + searchRequest.getTo());
            
            // Log détaillé des trains trouvés
            for (Train train : trains) {
                System.out.println("🚆 Train trouvé: " + train.getNumber() + 
                    " - " + (train.getDepartureStation() != null ? train.getDepartureStation().getName() : "NULL") +
                    " -> " + (train.getArrivalStation() != null ? train.getArrivalStation().getName() : "NULL") +
                    " - " + train.getPrice() + "€");
            }
            
            return trains.stream()
                    .map(TrainResponseDTO::convertToDTO)
                    .collect(Collectors.toList());
                    
        } catch (Exception e) {
            System.err.println("❌ Erreur service recherche: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Erreur lors de la recherche: " + e.getMessage(), e);
        }
    }

    public Train getTrainById(Long id) {
        return trainRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Train non trouvé"));
    }
}