package com.example.voyage.service;

import com.example.voyage.dto.FlightDTO;
import com.example.voyage.model.Flight;
import com.example.voyage.repository.FlightRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FlightService {
    
    private static final Logger logger = LoggerFactory.getLogger(FlightService.class);
    
    @Autowired
    private FlightRepository flightRepository;
    
    public List<FlightDTO> searchFlights(String from, String to, LocalDate departureDate, Integer passengers) {
        logger.info("🔍 RECHERCHE EN BASE DE DONNÉES: {} -> {} le {} pour {} passagers", from, to, departureDate, passengers);
        
        try {
            // 1. Recherche en base de données
            logger.info("📊 Appel du repository avec: from={}, to={}, date={}, passengers={}", 
                from, to, departureDate, passengers);
            
            List<Flight> flights = flightRepository.findFlights(from, to, departureDate, passengers);
            
            logger.info("📈 RÉSULTAT: {} vols trouvés en base de données", flights.size());
            
            // 2. Logguer chaque vol trouvé en détail
            for (int i = 0; i < flights.size(); i++) {
                Flight flight = flights.get(i);
                logger.info("✈️ Vol {}: {} - {} ({}) -> {} ({}) à {} - {}€ - {} sièges", 
                    i + 1,
                    flight.getFlightNumber(),
                    flight.getDepartureAirport() != null ? flight.getDepartureAirport().getCode() : "N/A",
                    flight.getDepartureAirport() != null ? flight.getDepartureAirport().getCity() : "N/A",
                    flight.getArrivalAirport() != null ? flight.getArrivalAirport().getCode() : "N/A",
                    flight.getArrivalAirport() != null ? flight.getArrivalAirport().getCity() : "N/A",
                    flight.getDepartureTime().toLocalTime(),
                    flight.getPrice(),
                    flight.getAvailableSeats());
            }
            
            // 3. Convertir en DTO
            List<FlightDTO> result = flights.stream()
                    .map(this::convertToDTO)
                    .collect(Collectors.toList());
                    
            logger.info("✅ SUCCÈS: Retour de {} vols depuis la base de données", result.size());
            return result;
            
        } catch (Exception e) {
            logger.error("❌ ERREUR CRITIQUE lors de la recherche en base: {}", e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Erreur lors de la recherche de vols: " + e.getMessage());
        }
    }
    
    public FlightDTO getFlightById(Long id) {
        logger.info("🔍 Recherche du vol par ID: {}", id);
        
        Flight flight = flightRepository.findById(id)
                .orElseThrow(() -> {
                    logger.error("❌ Vol non trouvé avec l'ID: {}", id);
                    return new RuntimeException("Vol non trouvé avec l'ID: " + id);
                });
                
        logger.info("✅ Vol trouvé: {} - {} -> {}", 
            flight.getFlightNumber(), 
            flight.getDepartureAirport().getCode(),
            flight.getArrivalAirport().getCode());
        return convertToDTO(flight);
    }

    public List<FlightDTO> getAllFlights() {
        logger.info("📊 Récupération de TOUS les vols en base");
        
        List<Flight> flights = flightRepository.findAll();
        logger.info("📈 TOTAL: {} vols dans la base de données", flights.size());
        
        // Logguer le résumé des vols
        for (Flight flight : flights) {
            logger.info("📋 Vol: {} - {} -> {} le {} à {} ({}€)", 
                flight.getFlightNumber(),
                flight.getDepartureAirport().getCode(),
                flight.getArrivalAirport().getCode(),
                flight.getDepartureTime().toLocalDate(),
                flight.getDepartureTime().toLocalTime(),
                flight.getPrice());
        }
        
        return flights.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    private FlightDTO convertToDTO(Flight flight) {
        try {
            FlightDTO dto = new FlightDTO();
            dto.setId(flight.getId());
            dto.setFlightNumber(flight.getFlightNumber());
            
            // Gestion sécurisée des relations
            if (flight.getAirline() != null) {
                dto.setAirline(flight.getAirline().getName());
                dto.setAirlineCode(flight.getAirline().getCode());
            } else {
                logger.warn("⚠️ Airline manquante pour le vol: {}", flight.getFlightNumber());
                dto.setAirline("Compagnie inconnue");
                dto.setAirlineCode("XX");
            }
            
            if (flight.getDepartureAirport() != null) {
                dto.setFrom(flight.getDepartureAirport().getCode());
                dto.setFromCity(flight.getDepartureAirport().getCity());
            } else {
                logger.warn("⚠️ Aéroport de départ manquant pour le vol: {}", flight.getFlightNumber());
                dto.setFrom("XXX");
                dto.setFromCity("Ville inconnue");
            }
            
            if (flight.getArrivalAirport() != null) {
                dto.setTo(flight.getArrivalAirport().getCode());
                dto.setToCity(flight.getArrivalAirport().getCity());
            } else {
                logger.warn("⚠️ Aéroport d'arrivée manquant pour le vol: {}", flight.getFlightNumber());
                dto.setTo("XXX");
                dto.setToCity("Ville inconnue");
            }
            
            dto.setDepartureTime(flight.getDepartureTime());
            dto.setArrivalTime(flight.getArrivalTime());
            dto.setDurationMinutes(flight.getDurationMinutes());
            dto.setPrice(flight.getPrice());
            dto.setAvailableSeats(flight.getAvailableSeats());
            dto.setAircraftType(flight.getAircraftType());
            
            return dto;
            
        } catch (Exception e) {
            logger.error("❌ Erreur conversion DTO pour le vol {}: {}", flight.getId(), e.getMessage());
            throw new RuntimeException("Erreur lors de la conversion du vol: " + e.getMessage());
        }
    }
}