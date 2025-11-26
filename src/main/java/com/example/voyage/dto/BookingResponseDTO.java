package com.example.voyage.dto;

import com.example.voyage.model.Booking;
import lombok.Data;
import java.time.format.DateTimeFormatter;

@Data
public class BookingResponseDTO {
    private Long id;
    private String reference;
    private Long trainId;
    private String trainNumber;
    private String bookingDate;
    private String travelDate;
    private Integer passengers;
    private String travelClass;
    private Double totalPrice;
    private String status;
    private String passengerName;
    private String passengerEmail;

    public static BookingResponseDTO fromEntity(Booking booking) {
        BookingResponseDTO dto = new BookingResponseDTO();
        dto.setId(booking.getId());
        dto.setReference(booking.getReference());
        dto.setTrainId(booking.getTrain().getId());
        dto.setTrainNumber(booking.getTrain().getNumber());
        dto.setBookingDate(booking.getBookingDate().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        dto.setTravelDate(booking.getTravelDate().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        dto.setPassengers(booking.getPassengers());
        dto.setTravelClass(booking.getTravelClass());
        dto.setTotalPrice(booking.getTotalPrice());
        dto.setStatus(booking.getStatus().name());
        dto.setPassengerName(booking.getPassengerName());
        dto.setPassengerEmail(booking.getPassengerEmail());
        return dto;
    }
}