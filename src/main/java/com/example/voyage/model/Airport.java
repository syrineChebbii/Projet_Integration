package com.example.voyage.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "airports")
public class Airport {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false, length = 3)
    private String code;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private String city;
    
    @Column(nullable = false)
    private String country;
    
    @OneToMany(mappedBy = "departureAirport")
    private List<Flight> departingFlights;
    
    @OneToMany(mappedBy = "arrivalAirport")
    private List<Flight> arrivingFlights;
    
    // Constructeurs
    public Airport() {}
    
    public Airport(String code, String name, String city, String country) {
        this.code = code;
        this.name = name;
        this.city = city;
        this.country = country;
    }
    
    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    
    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }
    
    public List<Flight> getDepartingFlights() { return departingFlights; }
    public void setDepartingFlights(List<Flight> departingFlights) { this.departingFlights = departingFlights; }
    
    public List<Flight> getArrivingFlights() { return arrivingFlights; }
    public void setArrivingFlights(List<Flight> arrivingFlights) { this.arrivingFlights = arrivingFlights; }
}