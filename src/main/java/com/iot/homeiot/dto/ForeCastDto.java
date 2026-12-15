package com.iot.homeiot.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class ForeCastDto {
    private Double latitude;
    private Double longitude;
    @JsonProperty("current")
    private CurrentWeatherDto currentWeather;

    public Double getLatitude() {
        return latitude;
    }

    public void setLatitude(Double latitude) {
        this.latitude = latitude;
    }

    public Double getLongitude() {
        return longitude;
    }

    public void setLongitude(Double longitude) {
        this.longitude = longitude;
    }

    public CurrentWeatherDto getCurrentWeather() {
        return currentWeather;
    }

    public void setCurrentWeather(CurrentWeatherDto currentWeather) {
        this.currentWeather = currentWeather;
    }
}
