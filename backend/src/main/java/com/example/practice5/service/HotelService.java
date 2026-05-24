package com.example.practice5.service;

import com.example.practice5.dto.HotelRequest;
import com.example.practice5.dto.HotelResponse;
import com.example.practice5.entity.Hotel;
import com.example.practice5.repository.HotelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor

public class HotelService {

    private final HotelRepository hotelRepository;

    public HotelResponse addHotel(HotelRequest request) {

        Hotel hotel = new Hotel();

        hotel.setHotelName(request.getHotelName());
        hotel.setAddress(request.getAddress());
        hotel.setCity(request.getCity());
        hotel.setState(request.getState());
        hotel.setCountry(request.getCountry());
        hotel.setRating(request.getRating());
        hotel.setContactNumber(request.getContactNumber());
        hotel.setDescription(request.getDescription());

        Hotel savedHotel = hotelRepository.save(hotel);

        return mapToResponse(savedHotel);
    }

    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    public Hotel getHotelById(Long id) {
        return hotelRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hotel not found"));
    }

    public List<Hotel> searchHotelsByCity(String city) {
        return hotelRepository.findByCity(city);
    }

    private HotelResponse mapToResponse(Hotel hotel) {

        return new HotelResponse(
                hotel.getHotelId(),
                hotel.getHotelName(),
                hotel.getAddress(),
                hotel.getCity(),
                hotel.getState(),
                hotel.getCountry(),
                hotel.getRating(),
                hotel.getContactNumber(),
                hotel.getDescription()
        );
    }
}