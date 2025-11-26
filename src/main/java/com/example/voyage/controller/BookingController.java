package com.example.voyage.controller;

import com.example.voyage.dto.BookingRequestDTO;
import com.example.voyage.dto.BookingResponseDTO;
import com.example.voyage.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class BookingController {
    
    private final BookingService bookingService;
    
    @PostMapping
    public ResponseEntity<BookingResponseDTO> createBooking(@Valid @RequestBody BookingRequestDTO bookingRequest) {
        BookingResponseDTO booking = bookingService.createBooking(bookingRequest);
        return ResponseEntity.ok(booking);
    }
    
    @GetMapping("/{reference}")
    public ResponseEntity<BookingResponseDTO> getBooking(@PathVariable String reference) {
        BookingResponseDTO booking = bookingService.getBookingByReference(reference);
        return ResponseEntity.ok(booking);
    }
    
    @GetMapping("/public/availability/{trainId}")
    public ResponseEntity<?> checkAvailability(@PathVariable Long trainId, 
                                              @RequestParam Integer passengers) {
        boolean available = bookingService.checkAvailability(trainId, passengers);
        return ResponseEntity.ok().body(new AvailabilityResponse(available));
    }
    
    public record AvailabilityResponse(boolean available) {}
}