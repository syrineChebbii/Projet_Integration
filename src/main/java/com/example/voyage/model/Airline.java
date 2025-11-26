package com.example.voyage.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "airlines")
public class Airline {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(unique = true, nullable = false, length = 3)
    private String code;
    
    private String logoUrl;
    
    @OneToMany(mappedBy = "airline")
    private List<Flight> flights;
    
    // Constructeurs
    public Airline() {}
    
    public Airline(String name, String code, String logoUrl) {
        this.name = name;
        this.code = code;
        this.logoUrl = logoUrl;
    }
    
    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    
    public String getLogoUrl() { return logoUrl; }
    public void setLogoUrl(String logoUrl) { this.logoUrl = logoUrl; }
    
    public List<Flight> getFlights() { return flights; }
    public void setFlights(List<Flight> flights) { this.flights = flights; }
}