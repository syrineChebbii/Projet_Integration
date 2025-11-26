package com.example.voyage.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
@Data
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false, length = 20)
    private String reference;
    
    @ManyToOne
    @JoinColumn(name = "train_id", nullable = false)
    private Train train;
    
    @Column(nullable = false)
    private LocalDateTime bookingDate;
    
    @Column(nullable = false)
    private LocalDateTime travelDate;
    
    @Column(nullable = false)
    private Integer passengers;
    
    @Column(nullable = false, length = 20)
    private String travelClass;
    
    @Column(nullable = false)
    private Double totalPrice;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private BookingStatus status;
    
    @Column(length = 100)
    private String passengerName;
    
    @Column(length = 100)
    private String passengerEmail;
    
    public enum BookingStatus {
        PENDING, CONFIRMED, CANCELLED, COMPLETED
    }
    
    @PrePersist
    public void generateReference() {
        this.reference = "TR" + System.currentTimeMillis();
        this.bookingDate = LocalDateTime.now();
    }
}