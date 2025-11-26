package com.example.voyage.repository;

import com.example.voyage.model.Flight;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface FlightRepository extends JpaRepository<Flight, Long> {
    
    @Query("SELECT f FROM Flight f WHERE " +
           "f.departureAirport.code = :from AND " +
           "f.arrivalAirport.code = :to AND " +
           "DATE(f.departureTime) = :departureDate AND " +
           "f.availableSeats >= :passengers " +
           "ORDER BY f.departureTime")
    List<Flight> findFlights(@Param("from") String from, 
                            @Param("to") String to, 
                            @Param("departureDate") LocalDate departureDate,
                            @Param("passengers") Integer passengers);
    
    // Pas besoin de la méthode findAllFlights() car JpaRepository fournit déjà findAll()
}