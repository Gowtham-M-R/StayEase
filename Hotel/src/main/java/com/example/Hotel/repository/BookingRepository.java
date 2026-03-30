package com.example.Hotel.repository;

import java.time.LocalDate;
import java.util.*;
import com.example.Hotel.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserId(Long userId);

    List<Booking> findByRoomIdAndCheckOutAfterAndCheckInBefore(Long id, LocalDate checkIn, LocalDate checkOut);
}