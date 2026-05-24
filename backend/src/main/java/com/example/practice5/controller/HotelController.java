package com.example.practice5.controller;

import com.example.practice5.dto.HotelRequest;
import com.example.practice5.dto.HotelResponse;
import com.example.practice5.entity.Hotel;
import com.example.practice5.service.HotelService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/hotels")
@RequiredArgsConstructor
@CrossOrigin("*")

public class HotelController {

    private final HotelService hotelService;

    @PostMapping
    public HotelResponse addHotel(@RequestBody HotelRequest request) {
        return hotelService.addHotel(request);
    }

    @GetMapping
    public List<Hotel> getAllHotels() {
        return hotelService.getAllHotels();
    }

    @GetMapping("/{id}")
    public Hotel getHotelById(@PathVariable Long id) {
        return hotelService.getHotelById(id);
    }

    @GetMapping("/search")
    public List<Hotel> searchHotels(@RequestParam String city) {
        return hotelService.searchHotelsByCity(city);
    }
}