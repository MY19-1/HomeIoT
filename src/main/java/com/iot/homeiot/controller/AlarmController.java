package com.iot.homeiot.controller;

import com.iot.homeiot.entity.AlarmEntity;
import com.iot.homeiot.service.AlarmService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class AlarmController {
    private final AlarmService alarmService;

    public AlarmController(AlarmService alarmService) {
        this.alarmService = alarmService;
    }

    @GetMapping("/alarm")
    public List<AlarmEntity> getAllAlarm(){
        return alarmService.getAllAlarms();
    }


}
