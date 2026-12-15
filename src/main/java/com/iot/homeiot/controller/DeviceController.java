package com.iot.homeiot.controller;

import com.iot.homeiot.entity.DeviceDataEntity;
import com.iot.homeiot.model.DeviceData;
import com.iot.homeiot.service.DeviceService;
import com.iot.homeiot.service.MqttService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;
import tools.jackson.databind.ObjectMapper;

import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

@RestController 
public class DeviceController {
    private final DeviceService deviceService;
    private final MqttService  mqttService;

    //构造器注入，获取DeviceService
    public DeviceController(DeviceService deviceService, MqttService mqttService, ObjectMapper objectMapper) {
        this.deviceService = deviceService;
        this.mqttService = mqttService;
    }

    @PostMapping ("/device/data")
    public String receiveData(@RequestBody DeviceData data){
        deviceService.updateDeviceData(data);//更新esp32返回的数据
        System.out.println("接收到设备数据：" + data);
        return "接收成功";
    }

    //获取设备数据和设备状态
    @GetMapping("/device/data")
    public Map<String, Object> getDeviceData(){
        Map<String,Object> response = new HashMap<>();
        response.put("data",deviceService.getLatestData());
        response.put("online",deviceService.getDeviceStatus());
        response.put("lastUpdateTime",deviceService.getLastUpdateTime());
        return response;
    }

    //分页查询历史数据
    @GetMapping("/device/history")
    public Map<String,Object> getHistoryData(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size){
            //@RequestParam：从HTTP请求中获取数据，并返回给相应的参数

        //创建分页条件
        Pageable  pageable = PageRequest.of(page,size);

        //调用service查询历史记录
        Page<DeviceDataEntity> history = deviceService.getHistory(pageable);

        //组织返回结果
        Map<String,Object> response = new HashMap<>();
        response.put("data",history.getContent());
        response.put("currentPage",pageable.getPageNumber());
        response.put("pageSize",pageable.getPageSize());
        response.put("totalPages",history.getTotalPages());
        response.put("totalElements",history.getTotalElements());

        return response;
    }

    //统计数据
    @GetMapping("/device/statistics")
    public Map<String,Object> getDeviceStatistics(){
    return deviceService.getTemperatureStatistics();
    }


}
