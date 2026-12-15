package com.iot.homeiot.controller;

import com.iot.homeiot.dto.ForeCastDto;
import com.iot.homeiot.dto.GeoCodingDto;
import com.iot.homeiot.service.WeatherService;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/weather")
public class WeatherController {
    private final WeatherService weatherService;

    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @RequestMapping("getCity")
    public GeoCodingDto getCity(@RequestParam String city){
        return weatherService.searchCity(city);
    }

    @RequestMapping("current")
    public ForeCastDto getCurrentWeather(@RequestParam String city){
        return weatherService.getCurrentWeather(city);
    }
}
