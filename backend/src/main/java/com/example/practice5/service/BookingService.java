package com.example.practice5.service;

import com.example.practice5.dto.BookingRequest;
import com.example.practice5.dto.BookingResponse;
import com.example.practice5.entity.*;
import com.example.practice5.repository.BookingRepository;
import com.example.practice5.repository.RoomRepository;
import com.example.practice5.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor

public class BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final RoomRepository roomRepository;

    public BookingResponse createBooking(BookingRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new RuntimeException("Room not found"));

        Booking booking = new Booking();

        booking.setUser(user);
        booking.setRoom(room);
        booking.setCheckInDate(request.getCheckInDate());
        booking.setCheckOutDate(request.getCheckOutDate());
        booking.setNumberOfGuests(request.getNumberOfGuests());

        double totalAmount = room.getCategory().getPricePerNight();

        booking.setTotalAmount(totalAmount);

        booking.setBookingStatus(BookingStatus.CONFIRMED);

        booking.setBookingDate(LocalDateTime.now());

        booking.setConfirmedAt(LocalDateTime.now());

        room.setRoomStatus(RoomStatus.BOOKED);

        roomRepository.save(room);

        Booking savedBooking = bookingRepository.save(booking);

        return new BookingResponse(
                savedBooking.getBookingId(),
                savedBooking.getRoom().getRoomId(),
                savedBooking.getCheckInDate(),
                savedBooking.getCheckOutDate(),
                savedBooking.getNumberOfGuests(),
                savedBooking.getTotalAmount(),
                savedBooking.getBookingStatus()
        );
    }

    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserUserId(userId);
    }
}