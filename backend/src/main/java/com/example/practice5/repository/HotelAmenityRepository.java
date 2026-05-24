package com.example.practice5.repository;

import com.example.practice5.entity.HotelAmenity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HotelAmenityRepository extends JpaRepository<HotelAmenity, Long> {
}