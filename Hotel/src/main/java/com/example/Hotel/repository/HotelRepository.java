package com.example.Hotel.repository;



import com.example.Hotel.model.Hotel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface HotelRepository extends JpaRepository<Hotel, Long> {

    List<Hotel> findByLocation(String location);
    List<Hotel> findByPricePerNightBetween(double min, double max);
}