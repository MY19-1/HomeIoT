package com.iot.homeiot.dto;

import java.util.List;

public class GeoCodingDto {
    private List<CityInfoDto> results;

    public List<CityInfoDto> getResults() {
        return results;
    }

    public void setResults(List<CityInfoDto> results) {
        this.results = results;
    }
}
