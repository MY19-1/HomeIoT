package com.iot.homeiot.service;

import com.iot.homeiot.model.DeviceData;
import jakarta.annotation.PostConstruct;
import org.eclipse.paho.client.mqttv3.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

import java.nio.charset.StandardCharsets;
import java.util.Map;

@Service
public class MqttService {
    //注入mqtt对象
    private final MqttClient mqttClient;
    private final DeviceService deviceService;
    private final ObjectMapper objectMapper;

    //创建回调对象
    public MqttService(MqttClient mqttClient, DeviceService deviceService, ObjectMapper objectMapper) {
        this.mqttClient = mqttClient;
        this.deviceService = deviceService;
        this.objectMapper = objectMapper; //这个是用来做数据类型转换的!
    }

    public void connect(){
        if (!mqttClient.isConnected()) {
            try {
                mqttClient.connect();
                System.out.println("MQTT Broker 连接成功！");

                mqttClient.setCallback(new MqttCallback() {
                    @Override
                    public void connectionLost(Throwable throwable) {
                        System.err.println("MQTT连接断开" + throwable.getMessage());
                    }

                    @Override
                    public void messageArrived(String topic, MqttMessage mqttMessage) {
                        try {
                            //获取mqtt消息内容
                            String json = new String(mqttMessage.getPayload(), StandardCharsets.UTF_8);
                            System.out.println("收到的原始JSON：" + json);

                            //将json数据转换成devicedata对象，让他再deviceservice里面能够进行调用
                            DeviceData data = objectMapper.readValue(json, DeviceData.class);

                            //调用deviceService来处理数据
                            deviceService.updateDeviceData(data);

                            System.out.println("MQTT数据处理成功！" + data.getDevice());
                        }
                        catch (Exception e) {
                            System.err.println("MQTT消息处理失败！"+ e.getMessage());
                        }
                    }


                    @Override
                    public void deliveryComplete(IMqttDeliveryToken token) {

                    }
                });
            }
            catch (MqttException e) {
                System.out.println("MQTT Broker 连接失败！"+e.getMessage());
            }
        }
        subscribe();
    }

    //springboot初始化完成后，自动连接broker
    @PostConstruct
    public void init(){
        connect();
    }

    @Value("${mqtt.topic}")
    private String topic;

    @Value("${mqtt.control-topic}")
    private String controlTopic;

    //订阅MQTT消息
    public void subscribe(){
        try {
            if (mqttClient.isConnected()) {
                mqttClient.subscribe(topic);
                System.out.println("MQTT订阅成功！" + topic);
            }
        }
        catch (MqttException e) {
            System.err.println("MQTT订阅失败！"+e.getMessage());
        }
    }

    //发布MQTT消息
    public void publish(String topic , String message){
        try {
            //判断MQTT客户端是否连接
            if (!mqttClient.isConnected()){
                throw new RuntimeException("MQTT客户端尚未连接");
            }

            //转换成utf8的编译模式
            byte[] bytes = message.getBytes(StandardCharsets.UTF_8);

            //创建MQTT消息对象
            MqttMessage mqttMessage = new MqttMessage(bytes);

            //设置消息等级
            mqttMessage.setQos(1);

            //发布消息
            mqttClient.publish(topic,mqttMessage);

            System.out.println("MQTT消息发送成功！");
            System.out.println("主题："+topic);
            System.out.println("内容：" + message);

        }
        catch (MqttException e) {
            System.err.println("MQTT消息发送失败！"+e.getMessage());
            throw new RuntimeException("MQTT消息发送失败！"+e.getMessage());
        }
    }
    // 发布 ESP32 蜂鸣器控制指令
    public void publishControl(Map<String, Boolean> command) {
        try {
            String message = objectMapper.writeValueAsString(command);
            //序列化，转换成json字符串

            publish(controlTopic, message);

        } catch (Exception e) {
            throw new RuntimeException("控制指令处理失败！", e);
        }
    }
}
