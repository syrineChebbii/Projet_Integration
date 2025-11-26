package com.example.voyage.repository;

import com.example.voyage.model.Train;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TrainRepository extends JpaRepository<Train, Long> {

    // === NOUVEAU : charge les stations pour éviter LazyInitializationException ===
    @Query("""
           SELECT t 
           FROM Train t
           JOIN FETCH t.departureStation
           JOIN FETCH t.arrivalStation
           """)
    List<Train> findAllWithStations();


    // Recherche avec filtres + chargement des stations
    @Query("""
           SELECT t 
           FROM Train t
           JOIN FETCH t.departureStation
           JOIN FETCH t.arrivalStation
           WHERE t.departureStation.code = :from 
           AND t.arrivalStation.code = :to 
           AND t.availableSeats >= :passengers
           """)
    List<Train> findAvailableTrains(
            @Param("from") String from,
            @Param("to") String to,
            @Param("passengers") Integer passengers
    );


    // Méthode de secours (si needed)
    @Query("""
           SELECT t 
           FROM Train t
           JOIN FETCH t.departureStation
           JOIN FETCH t.arrivalStation
           WHERE t.departureStation.code = :from 
           AND t.arrivalStation.code = :to
           """)
    List<Train> findByStationCodes(
            @Param("from") String from,
            @Param("to") String to
    );
}
