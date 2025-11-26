package com.example.voyage.repository;

import com.example.voyage.model.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CarRepository extends JpaRepository<Car, Long> {
    
    // Recherche de voitures par ville de prise en charge et de restitution
    @Query("SELECT c FROM Car c WHERE c.pickupCity = :pickupCity AND c.dropoffCity = :dropoffCity AND c.availableCars >= :carsNeeded")
    List<Car> findAvailableCars(
            @Param("pickupCity") String pickupCity,
            @Param("dropoffCity") String dropoffCity,
            @Param("carsNeeded") Integer carsNeeded
    );
    
    // Recherche avec filtres supplémentaires
    @Query("SELECT c FROM Car c WHERE c.pickupCity = :pickupCity AND c.dropoffCity = :dropoffCity AND c.availableCars >= :carsNeeded AND c.passengerCapacity >= :passengers AND c.type = :type")
    List<Car> findAvailableCarsWithFilters(
            @Param("pickupCity") String pickupCity,
            @Param("dropoffCity") String dropoffCity,
            @Param("carsNeeded") Integer carsNeeded,
            @Param("passengers") Integer passengers,
            @Param("type") String type
    );
    
    // Recherche par type de voiture
    List<Car> findByType(String type);
    
    // Recherche par ville de prise en charge
    List<Car> findByPickupCity(String pickupCity);
}