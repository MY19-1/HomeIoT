package com.iot.homeiot.service;

import com.iot.homeiot.client.OpenMeteoClient;
import com.iot.homeiot.dto.CityInfoDto;
import com.iot.homeiot.dto.ForeCastDto;
import com.iot.homeiot.dto.GeoCodingDto;
import org.springframework.stereotype.Service;

@Service
public class WeatherService {
    private final OpenMeteoClient openMeteoClient;

    public WeatherService(OpenMeteoClient openMeteoClient) {
        this.openMeteoClient = openMeteoClient;
    }

    public GeoCodingDto searchCity(String city){
        return openMeteoClient.searchCity(city);
    }

    public ForeCastDto getCurrentWeather(String city){
        //根据城市名称，查询地理位置
        GeoCodingDto cityResponse = openMeteoClient.searchCity(city);

        //判断是否找到城市
        if (cityResponse.getResults() == null || cityResponse.getResults().isEmpty()) {
            throw new RuntimeException("未查询到该城市");
        }

        //获取第一个城市的结果，因为可能会有城市同名
        CityInfoDto cityInfo = cityResponse.getResults().get(0);

        //通过经纬度查询天气
        return openMeteoClient.getCurrentWeather(
                cityInfo.getLatitude(),
                cityInfo.getLongitude()
        );
    }
}
