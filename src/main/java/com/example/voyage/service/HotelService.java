package com.example.voyage.service;

import com.example.voyage.model.Hotel;
import com.example.voyage.repository.HotelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class HotelService {

    private final HotelRepository hotelRepository;

    public List<Hotel> searchHotels(String destination, Integer guests, Integer rooms) {
        if (rooms != null && rooms > 0) {
            return hotelRepository.searchHotelsWithAvailability(destination, rooms);
        } else {
            return hotelRepository.searchByDestination(destination);
        }
    }

    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    public Hotel getHotelById(Long id) {
        return hotelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hôtel non trouvé avec l'id: " + id));
    }

    public Hotel createHotel(Hotel hotel) {
        return hotelRepository.save(hotel);
    }

    public List<Hotel> getHotelsByCity(String city) {
        return hotelRepository.findByCityContainingIgnoreCase(city);
    }
}