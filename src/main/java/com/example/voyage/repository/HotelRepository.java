package com.example.voyage.repository;

import com.example.voyage.model.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HotelRepository extends JpaRepository<Hotel, Long> {
    
    List<Hotel> findByCityContainingIgnoreCase(String city);
    List<Hotel> findByCountryContainingIgnoreCase(String country);
    List<Hotel> findByNameContainingIgnoreCase(String name);
    
    @Query("SELECT h FROM Hotel h WHERE " +
           "LOWER(h.city) LIKE LOWER(CONCAT('%', :destination, '%')) OR " +
           "LOWER(h.country) LIKE LOWER(CONCAT('%', :destination, '%')) OR " +
           "LOWER(h.name) LIKE LOWER(CONCAT('%', :destination, '%'))")
    List<Hotel> searchByDestination(@Param("destination") String destination);
    
    @Query("SELECT h FROM Hotel h WHERE " +
           "(LOWER(h.city) LIKE LOWER(CONCAT('%', :destination, '%')) OR " +
           "LOWER(h.country) LIKE LOWER(CONCAT('%', :destination, '%'))) AND " +
           "h.availableRooms >= :roomsRequired")
    List<Hotel> searchHotelsWithAvailability(@Param("destination") String destination, 
                                           @Param("roomsRequired") Integer roomsRequired);
}