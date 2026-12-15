package com.iot.homeiot.dto;

public class EnvironmentAnalysisDto {
    private Double indoorHumidity;
    private Double outdoorHumidity;
    private Double indoorTemperature;
    private Double outdoorTemperature;

    public Double getIndoorHumidity() {
        return indoorHumidity;
    }

    public void setIndoorHumidity(Double indoorHumidity) {
        this.indoorHumidity = indoorHumidity;
    }

    public Double getOutdoorHumidity() {
        return outdoorHumidity;
    }

    public void setOutdoorHumidity(Double outdoorHumidity) {
        this.outdoorHumidity = outdoorHumidity;
    }

    public Double getIndoorTemperature() {
        return indoorTemperature;
    }

    public void setIndoorTemperature(Double indoorTemperature) {
        this.indoorTemperature = indoorTemperature;
    }

    public Double getOutdoorTemperature() {
        return outdoorTemperature;
    }

    public void setOutdoorTemperature(Double outdoorTemperature) {
        this.outdoorTemperature = outdoorTemperature;
    }
}
