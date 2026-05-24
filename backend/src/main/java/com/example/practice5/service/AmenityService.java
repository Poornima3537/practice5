package com.example.practice5.service;

import com.example.practice5.dto.AmenityRequest;
import com.example.practice5.dto.AmenityResponse;
import com.example.practice5.entity.Amenity;
import com.example.practice5.repository.AmenityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor

public class AmenityService {

    private final AmenityRepository amenityRepository;

    public AmenityResponse addAmenity(AmenityRequest request) {

        Amenity amenity = new Amenity();

        amenity.setAmenityName(request.getAmenityName());

        Amenity savedAmenity = amenityRepository.save(amenity);

        return new AmenityResponse(
                savedAmenity.getAmenityId(),
                savedAmenity.getAmenityName()
        );
    }

    public List<Amenity> getAllAmenities() {
        return amenityRepository.findAll();
    }
}