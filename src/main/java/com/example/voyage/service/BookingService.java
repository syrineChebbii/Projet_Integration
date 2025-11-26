package com.example.voyage.service;

import com.example.voyage.dto.BookingRequestDTO;
import com.example.voyage.dto.BookingResponseDTO;
import com.example.voyage.model.Booking;
import com.example.voyage.model.Train;
import com.example.voyage.repository.BookingRepository;
import com.example.voyage.repository.TrainRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingService {
    
    private final BookingRepository bookingRepository;
    private final TrainRepository trainRepository;
    
    @Transactional
    public BookingResponseDTO createBooking(BookingRequestDTO bookingRequest) {
        // Récupérer le train
        Train train = trainRepository.findById(bookingRequest.getTrainId())
                .orElseThrow(() -> new RuntimeException("Train non trouvé"));
        
        // Vérifier la disponibilité des places
        if (train.getAvailableSeats() < bookingRequest.getPassengers()) {
            throw new RuntimeException("Places insuffisantes disponibles");
        }
        
        // Créer la réservation
        Booking booking = new Booking();
        booking.setTrain(train);
        booking.setTravelDate(LocalDateTime.parse(bookingRequest.getTravelDate() + "T00:00:00"));
        booking.setPassengers(bookingRequest.getPassengers());
        booking.setTravelClass(bookingRequest.getTravelClass());
        booking.setTotalPrice(train.getPrice() * bookingRequest.getPassengers());
        booking.setStatus(Booking.BookingStatus.CONFIRMED);
        booking.setPassengerName(bookingRequest.getPassengerName());
        booking.setPassengerEmail(bookingRequest.getPassengerEmail());
        
        // Mettre à jour les places disponibles
        train.setAvailableSeats(train.getAvailableSeats() - bookingRequest.getPassengers());
        trainRepository.save(train);
        
        // Sauvegarder la réservation
        Booking savedBooking = bookingRepository.save(booking);
        
        return BookingResponseDTO.fromEntity(savedBooking);
    }
    
    public BookingResponseDTO getBookingByReference(String reference) {
        Booking booking = bookingRepository.findByReference(reference)
                .orElseThrow(() -> new RuntimeException("Réservation non trouvée"));
        return BookingResponseDTO.fromEntity(booking);
    }
    
    public List<BookingResponseDTO> getAllBookings() {
        return bookingRepository.findAll().stream()
                .map(BookingResponseDTO::fromEntity)
                .collect(Collectors.toList());
    }
    
    @Transactional
    public void cancelBooking(String reference) {
        Booking booking = bookingRepository.findByReference(reference)
                .orElseThrow(() -> new RuntimeException("Réservation non trouvée"));
        
        // Rembourser les places
        Train train = booking.getTrain();
        train.setAvailableSeats(train.getAvailableSeats() + booking.getPassengers());
        trainRepository.save(train);
        
        // Annuler la réservation
        booking.setStatus(Booking.BookingStatus.CANCELLED);
        bookingRepository.save(booking);
    }
    
    public boolean checkAvailability(Long trainId, Integer passengers) {
        Train train = trainRepository.findById(trainId)
                .orElseThrow(() -> new RuntimeException("Train non trouvé"));
        return train.getAvailableSeats() >= passengers;
    }
}