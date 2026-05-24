package com.example.practice5.controller;

import com.example.practice5.dto.AmenityRequest;
import com.example.practice5.dto.AmenityResponse;
import com.example.practice5.entity.Amenity;
import com.example.practice5.service.AmenityService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/amenities")
@RequiredArgsConstructor
@CrossOrigin("*")

public class AmenityController {

    private final AmenityService amenityService;

    @PostMapping
    public AmenityResponse addAmenity(@RequestBody AmenityRequest request) {
        return amenityService.addAmenity(request);
    }

    @GetMapping
    public List<Amenity> getAllAmenities() {
        return amenityService.getAllAmenities();
    }
}