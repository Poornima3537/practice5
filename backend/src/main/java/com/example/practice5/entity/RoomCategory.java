package com.example.practice5.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "room_categories")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class RoomCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long categoryId;

    @ManyToOne
    @JoinColumn(name = "hotel_id")
    private Hotel hotel;

    private String categoryName;

    private Double pricePerNight;

    private Integer capacity;

    private String bedType;

    private Integer totalRooms;
}