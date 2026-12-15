package com.iot.homeiot.client;

import com.iot.homeiot.dto.CurrentWeatherDto;
import com.iot.homeiot.dto.ForeCastDto;
import com.iot.homeiot.dto.GeoCodingDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
//这个标签的意思就是说让spring对这个类进行管理，这样其他类就可以通过构造器来注入
public class OpenMeteoClient {
    private final RestClient restClient;

    public OpenMeteoClient(RestClient.Builder builder) {
        this.restClient = builder.build();
    }

    //注入api地址，和application对应的
    @Value("${open-meteo.geocoding-url}")
    private String geocodingUrl;

    @Value("${open-meteo.weather-url}")
    private String weatherUrl;

    //城市搜索
    public GeoCodingDto searchCity(String city){
        return restClient.get()//发起get请求
                .uri(geocodingUrl + "?name={city}&count=1&language=zh&format=json", city)
                .retrieve()//执行请求并获取响应
                .body(GeoCodingDto.class);  //把响应内容接收成字符串格式，还是json，后面用dto转成Java类型的
    }

    //根据经纬度查询天气
    public ForeCastDto getCurrentWeather(Double latitude, Double longitude){
        return restClient.get()
                .uri(weatherUrl
                                + "?latitude={latitude}"
                                + "&longitude={longitude}"
                                + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m"
                                + "&timezone=auto",
                        latitude, longitude)
                .retrieve()
                .body(ForeCastDto.class);

    }
}
