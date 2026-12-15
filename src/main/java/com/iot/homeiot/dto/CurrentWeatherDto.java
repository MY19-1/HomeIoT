package com.iot.homeiot.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class CurrentWeatherDto {
    @JsonProperty("temperature_2m")
    private Double temperature;

    @JsonProperty("relative_humidity_2m")
    private Double humidity;

    @JsonProperty("apparent_temperature")
    private Double apparentTemperature;

    @JsonProperty("weather_code")
    private Integer weatherCode;

    @JsonProperty("wind_speed_10m")
    private Double windSpeed;

    public Double getTemperature() {
        return temperature;
    }

    public void setTemperature(Double temperature) {
        this.temperature = temperature;
    }

    public Double getHumidity() {
        return humidity;
    }

    public void setHumidity(Double humidity) {
        this.humidity = humidity;
    }

    public Double getApparentTemperature() {
        return apparentTemperature;
    }

    public void setApparentTemperature(Double apparentTemperature) {
        this.apparentTemperature = apparentTemperature;
    }

    public Integer getWeatherCode() {
        return weatherCode;
    }

    public void setWeatherCode(Integer weatherCode) {
        this.weatherCode = weatherCode;
    }

    public Double getWindSpeed() {
        return windSpeed;
    }

    public void setWindSpeed(Double windSpeed) {
        this.windSpeed = windSpeed;
    }
}
