package com.example.voyage.dto;

import com.example.voyage.model.Car;
import lombok.Data;

@Data
public class CarResponseDTO {
    private Long id;
    private String brand;
    private String model;
    private String type;
    private Integer yearModel;
    private Double price;
    private Integer availableCars;
    private String pickupCity;
    private String dropoffCity;
    private String imageUrl;
    private String description;
    private Integer passengerCapacity;
    private Integer baggageCapacity;
    private String fuelType;
    private String transmission;
    private Boolean airConditioning;
    private Boolean unlimitedMileage;
    
    public static CarResponseDTO fromEntity(Car car) {
        CarResponseDTO dto = new CarResponseDTO();
        dto.setId(car.getId());
        dto.setBrand(car.getBrand());
        dto.setModel(car.getModel());
        dto.setType(car.getType());
        dto.setYearModel(car.getYearModel());
        dto.setPrice(car.getPrice());
        dto.setAvailableCars(car.getAvailableCars());
        dto.setPickupCity(car.getPickupCity());
        dto.setDropoffCity(car.getDropoffCity());
        dto.setImageUrl(car.getImageUrl());
        dto.setDescription(car.getDescription());
        dto.setPassengerCapacity(car.getPassengerCapacity());
        dto.setBaggageCapacity(car.getBaggageCapacity());
        dto.setFuelType(car.getFuelType());
        dto.setTransmission(car.getTransmission());
        dto.setAirConditioning(car.getAirConditioning());
        dto.setUnlimitedMileage(car.getUnlimitedMileage());
        return dto;
    }
}