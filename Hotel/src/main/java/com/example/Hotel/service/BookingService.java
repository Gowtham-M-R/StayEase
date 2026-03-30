package com.example.Hotel.service;

import com.example.Hotel.model.*;
import com.example.Hotel.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private RoomRepository roomRepository;

    // ✅ MISSING (IMPORTANT)
    @Autowired
    private UserRepository userRepository;

    public Booking bookRoom(Booking booking) {

        // ✅ Validate input
        if (booking.getCheckIn() == null || booking.getCheckOut() == null) {
            throw new RuntimeException("Check-in and Check-out dates are required");
        }

        if (booking.getCheckOut().isBefore(booking.getCheckIn())) {
            throw new RuntimeException("Check-out date must be after check-in date");
        }

        // ✅ Fetch user
        User user = userRepository.findById(booking.getUser().getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // ✅ Fetch room
        Room room = roomRepository.findById(booking.getRoom().getId())
                .orElseThrow(() -> new RuntimeException("Room not found"));

        // ✅ Check date conflicts
        List<Booking> conflicts = bookingRepository
                .findByRoomIdAndCheckOutAfterAndCheckInBefore(
                        room.getId(),
                        booking.getCheckIn(),
                        booking.getCheckOut()
                );

        if (!conflicts.isEmpty()) {
            throw new RuntimeException("Room already booked for selected dates");
        }

        // ✅ Set proper objects
        booking.setUser(user);
        booking.setRoom(room);

        // ✅ Set booking status
        booking.setStatus("PAID");

        return bookingRepository.save(booking);
    }

    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserId(userId);
    }
}