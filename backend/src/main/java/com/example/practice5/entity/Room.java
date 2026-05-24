package com.example.practice5.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "rooms")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long roomId;

    @ManyToOne
    @JoinColumn(name = "hotel_id")
    private Hotel hotel;

    @ManyToOne
    @JoinColumn(name = "category_id")
    private RoomCategory category;

    private String roomNumber;

    private Integer floorNumber;

    @Enumerated(EnumType.STRING)
    private RoomStatus roomStatus;
}