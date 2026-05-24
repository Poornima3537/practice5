package com.example.practice5.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "hotels")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class Hotel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long hotelId;

    private String hotelName;

    private String address;

    private String city;

    private String state;

    private String country;

    private Double rating;

    private String contactNumber;

    @Column(columnDefinition = "TEXT")
    private String description;
}