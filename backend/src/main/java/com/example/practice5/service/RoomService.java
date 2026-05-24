package com.example.practice5.service;

import com.example.practice5.dto.RoomRequest;
import com.example.practice5.dto.RoomResponse;
import com.example.practice5.entity.Room;
import com.example.practice5.entity.RoomCategory;
import com.example.practice5.repository.HotelRepository;
import com.example.practice5.repository.RoomCategoryRepository;
import com.example.practice5.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor

public class RoomService {

    private final RoomRepository roomRepository;
    private final HotelRepository hotelRepository;
    private final RoomCategoryRepository categoryRepository;

    public RoomResponse addRoom(RoomRequest request) {

        Room room = new Room();

        room.setHotel(
                hotelRepository.findById(request.getHotelId())
                        .orElseThrow(() -> new RuntimeException("Hotel not found"))
        );

        RoomCategory category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));

        room.setCategory(category);

        room.setRoomNumber(request.getRoomNumber());
        room.setFloorNumber(request.getFloorNumber());
        room.setRoomStatus(request.getRoomStatus());

        Room savedRoom = roomRepository.save(room);

        return new RoomResponse(
                savedRoom.getRoomId(),
                savedRoom.getRoomNumber(),
                savedRoom.getFloorNumber(),
                savedRoom.getRoomStatus()
        );
    }

    public List<Room> getRoomsByHotel(Long hotelId) {
        return roomRepository.findByHotelHotelId(hotelId);
    }
}