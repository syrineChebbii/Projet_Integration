package com.example.voyage.dto;

import com.example.voyage.model.Train;
import lombok.Data;

@Data
public class TrainResponseDTO {
    private Long id;
    private String number;
    private String departureStation;
    private String arrivalStation;
    private String departureTime;
    private String arrivalTime;
    private String duration;
    private Double price;
    private String trainClass;
    private Integer availableSeats;
    private String type;
    private String departureStationCode;
    private String arrivalStationCode;

    // Renommez fromEntity en convertToDTO pour matcher le service
    public static TrainResponseDTO convertToDTO(Train train) {
        TrainResponseDTO dto = new TrainResponseDTO();
        dto.setId(train.getId());
        dto.setNumber(train.getNumber());
        
        // Vérifications de null pour éviter NullPointerException
        if (train.getDepartureStation() != null) {
            dto.setDepartureStation(train.getDepartureStation().getName());
            dto.setDepartureStationCode(train.getDepartureStation().getCode());
        } else {
            dto.setDepartureStation("Inconnue");
            dto.setDepartureStationCode("UNK");
        }
        
        if (train.getArrivalStation() != null) {
            dto.setArrivalStation(train.getArrivalStation().getName());
            dto.setArrivalStationCode(train.getArrivalStation().getCode());
        } else {
            dto.setArrivalStation("Inconnue");
            dto.setArrivalStationCode("UNK");
        }
        
        dto.setDepartureTime(train.getDepartureTime() != null ? train.getDepartureTime().toString() : "00:00");
        dto.setArrivalTime(train.getArrivalTime() != null ? train.getArrivalTime().toString() : "00:00");
        dto.setDuration(train.getDuration() != null ? train.getDuration() : "0h");
        dto.setPrice(train.getPrice() != null ? train.getPrice() : 0.0);
        dto.setTrainClass(train.getTrainClass() != null ? train.getTrainClass() : "UNKNOWN");
        dto.setAvailableSeats(train.getAvailableSeats() != null ? train.getAvailableSeats() : 0);
        dto.setType(train.getType() != null ? train.getType() : "UNKNOWN");
        
        return dto;
    }
}