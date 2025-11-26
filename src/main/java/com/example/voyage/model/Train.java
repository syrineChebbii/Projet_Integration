package com.example.voyage.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalTime;
import java.time.LocalDateTime;

@Entity
@Table(name = "trains")
@Data
public class Train {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "number", nullable = false, length = 20)
    private String number;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "departure_station_id", nullable = false)
    private Station departureStation;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "arrival_station_id", nullable = false)
    private Station arrivalStation;
    
    @Column(name = "departure_time", nullable = false)
    private LocalTime departureTime;
    
    @Column(name = "arrival_time", nullable = false)
    private LocalTime arrivalTime;
    
    @Column(name = "duration", nullable = false, length = 10)
    private String duration;
    
    @Column(name = "price", nullable = false)
    private Double price;
    
    @Column(name = "train_class", nullable = false, length = 20)
    private String trainClass;
    
    @Column(name = "available_seats", nullable = false)
    private Integer availableSeats;
    
    @Column(name = "type", nullable = false, length = 10)
    private String type;
    
    // AJOUTEZ CE CHAMP POUR CORRESPONDRE À LA TABLE
    @Column(name = "created_at")
    private LocalDateTime createdAt;
}