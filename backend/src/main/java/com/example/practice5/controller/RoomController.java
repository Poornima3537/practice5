package com.example.practice5.controller;

import com.example.practice5.dto.RoomRequest;
import com.example.practice5.dto.RoomResponse;
import com.example.practice5.entity.Room;
import com.example.practice5.service.RoomService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
@CrossOrigin("*")

public class RoomController {

    private final RoomService roomService;

    @PostMapping
    public RoomResponse addRoom(@RequestBody RoomRequest request) {
        return roomService.addRoom(request);
    }

    @GetMapping("/hotel/{hotelId}")
    public List<Room> getRoomsByHotel(@PathVariable Long hotelId) {
        return roomService.getRoomsByHotel(hotelId);
    }
}