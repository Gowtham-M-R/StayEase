package com.example.Hotel.service;

import com.example.Hotel.model.Hotel;
import com.example.Hotel.repository.HotelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class HotelService {

    @Autowired
    private HotelRepository hotelRepository;

    public List<Hotel> getAllHotels() {
        return hotelRepository.findAll();
    }

    public List<Hotel> filterByLocation(String location) {
        return hotelRepository.findByLocation(location);
    }

    public List<Hotel> filterByPrice(double min, double max) {
        return hotelRepository.findByPricePerNightBetween(min, max);
    }

    public Hotel addHotel(Hotel hotel) {
        return hotelRepository.save(hotel);
    }
}