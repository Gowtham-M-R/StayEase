package com.example.Hotel.controller;

import com.example.Hotel.model.Hotel;
import com.example.Hotel.service.HotelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

        import java.util.List;

@RestController
@RequestMapping("/api/hotels")
@CrossOrigin("*")
public class HotelController {

    @Autowired
    private HotelService hotelService;

    @GetMapping
    public List<Hotel> getAllHotels() {
        return hotelService.getAllHotels();
    }

    @GetMapping("/location")
    public List<Hotel> byLocation(@RequestParam String location) {
        return hotelService.filterByLocation(location);
    }

    @GetMapping("/price")
    public List<Hotel> byPrice(@RequestParam double min,
                               @RequestParam double max) {
        return hotelService.filterByPrice(min, max);
    }

    @PostMapping
    public Hotel addHotel(@RequestBody Hotel hotel) {
        return hotelService.addHotel(hotel);
    }
}