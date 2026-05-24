package com.example.practice5.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class HotelResponse {

    private Long hotelId;
    private String hotelName;
    private String address;
    private String city;
    private String state;
    private String country;
    private Double rating;
    private String contactNumber;
    private String description;
}