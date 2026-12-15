package com.iot.homeiot.controller;

import com.iot.homeiot.service.MqttService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/device/control")
public class DeviceControlController {
    private final MqttService mqttService;

    public DeviceControlController(MqttService mqttService) {
        this.mqttService = mqttService;
    }

    //控制蜂鸣器
    @PostMapping("/buzzerControl")
    public Map<String , Object> buzzerController(@RequestBody Map<String,Boolean> response){
        //获取前端传来的蜂窝器状态
        Boolean buzzer = response.get("buzzer");

        if (buzzer==null){
            throw new IllegalArgumentException("缺少蜂窝器状态！");
        }

        //组织控制命令
        Map<String, Boolean> command = Map.of("buzzer", buzzer);

        //调用mqttservice里面的发布方法来发送
        mqttService.publishControl(command);

        return Map.of(
                "success", true,
                "message", buzzer
                        ? "蜂鸣器开启指令已发送"
                        : "蜂鸣器关闭指令已发送"
        );
    }

    //控制led小灯
    @PostMapping("/ledControl")
    public Map<String,Object> ledControl(@RequestBody Map<String,Boolean> response){
        Boolean led = response.get("led");

        if (led == null){
            throw new IllegalArgumentException("缺少led小灯状态!");
        }

        Map<String, Boolean> command = Map.of("led", led);
        mqttService.publishControl(command);
        return Map.of(
                "success", true,
                "message", led
                        ? "led开启指令已发送"
                        : "led关闭指令已发送"
        );
    }
}
