package com.example.voyage.dto;

import java.time.LocalDateTime;

public class FlightDTO {
    private Long id;
    private String flightNumber;
    private String airline;
    private String airlineCode;
    private String from;
    private String to;
    private String fromCity;
    private String toCity;
    private LocalDateTime departureTime;
    private LocalDateTime arrivalTime;
    private Integer durationMinutes;
    private Double price;
    private Integer availableSeats;
    private String aircraftType;
    
    // Constructeurs
    public FlightDTO() {}
    
    public FlightDTO(Long id, String flightNumber, String airline, String airlineCode, 
                    String from, String to, String fromCity, String toCity, 
                    LocalDateTime departureTime, LocalDateTime arrivalTime, 
                    Integer durationMinutes, Double price, Integer availableSeats, 
                    String aircraftType) {
        this.id = id;
        this.flightNumber = flightNumber;
        this.airline = airline;
        this.airlineCode = airlineCode;
        this.from = from;
        this.to = to;
        this.fromCity = fromCity;
        this.toCity = toCity;
        this.departureTime = departureTime;
        this.arrivalTime = arrivalTime;
        this.durationMinutes = durationMinutes;
        this.price = price;
        this.availableSeats = availableSeats;
        this.aircraftType = aircraftType;
    }
    
    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getFlightNumber() { return flightNumber; }
    public void setFlightNumber(String flightNumber) { this.flightNumber = flightNumber; }
    
    public String getAirline() { return airline; }
    public void setAirline(String airline) { this.airline = airline; }
    
    public String getAirlineCode() { return airlineCode; }
    public void setAirlineCode(String airlineCode) { this.airlineCode = airlineCode; }
    
    public String getFrom() { return from; }
    public void setFrom(String from) { this.from = from; }
    
    public String getTo() { return to; }
    public void setTo(String to) { this.to = to; }
    
    public String getFromCity() { return fromCity; }
    public void setFromCity(String fromCity) { this.fromCity = fromCity; }
    
    public String getToCity() { return toCity; }
    public void setToCity(String toCity) { this.toCity = toCity; }
    
    public LocalDateTime getDepartureTime() { return departureTime; }
    public void setDepartureTime(LocalDateTime departureTime) { this.departureTime = departureTime; }
    
    public LocalDateTime getArrivalTime() { return arrivalTime; }
    public void setArrivalTime(LocalDateTime arrivalTime) { this.arrivalTime = arrivalTime; }
    
    public Integer getDurationMinutes() { return durationMinutes; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }
    
    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
    
    public Integer getAvailableSeats() { return availableSeats; }
    public void setAvailableSeats(Integer availableSeats) { this.availableSeats = availableSeats; }
    
    public String getAircraftType() { return aircraftType; }
    public void setAircraftType(String aircraftType) { this.aircraftType = aircraftType; }
    
    // Méthodes utilitaires pour le frontend
    public String getFormattedDuration() {
        if (durationMinutes == null) return "";
        int hours = durationMinutes / 60;
        int minutes = durationMinutes % 60;
        return hours + "h" + (minutes > 0 ? String.format("%02d", minutes) : "");
    }
    
    public String getFormattedDepartureTime() {
        return departureTime != null ? departureTime.toLocalTime().toString() : "";
    }
    
    public String getFormattedArrivalTime() {
        return arrivalTime != null ? arrivalTime.toLocalTime().toString() : "";
    }
    
    public String getFormattedDate() {
        return departureTime != null ? departureTime.toLocalDate().toString() : "";
    }
    
    @Override
    public String toString() {
        return "FlightDTO{" +
                "id=" + id +
                ", flightNumber='" + flightNumber + '\'' +
                ", airline='" + airline + '\'' +
                ", from='" + from + '\'' +
                ", to='" + to + '\'' +
                ", price=" + price +
                '}';
    }
}