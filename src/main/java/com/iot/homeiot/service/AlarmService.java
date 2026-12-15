package com.iot.homeiot.service;

import com.iot.homeiot.Enums.AlarmStatus;
import com.iot.homeiot.Enums.AlarmType;
import com.iot.homeiot.entity.AlarmEntity;
import com.iot.homeiot.repository.AlarmRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class AlarmService {
    //注入repository
    private final AlarmRepository alarmRepository;
    private final EmailService emailService;

    public AlarmService(AlarmRepository alarmRepository,EmailService emailService) {
        this.alarmRepository = alarmRepository;
        this.emailService = emailService;
    }

    //异常判断
    public AlarmType checkTemperature(Double temperature){
        if (temperature > 30){
            return AlarmType.TEMPERATURE_HIGH;
        }
        if (temperature < 10){
            return AlarmType.TEMPERATURE_LOW;
        }
        return null;
    }
    public AlarmType checkHumidity(Double humidity){
        if (humidity >= 70) {
            return AlarmType.HUMIDITY_HIGH;
        }
        if (humidity <= 30) {
            return AlarmType.HUMIDITY_LOW;
        }
        return null;
    }

    public void handleTemperature(Double temperature) {
        //判断温度是否异常
        AlarmType alarmType = checkTemperature(temperature);
        if (alarmType != null) {
            //异常处理分支
            //查询是否存在相同的警告类型
            Optional<AlarmEntity> existAlarm = alarmRepository.findByAlarmTypeAndStatus(
                    alarmType, AlarmStatus.ACTIVE
            );

            //判断报警是否已经存在，如果已经创建警告就返回
            if (existAlarm.isPresent()) {
                return;
            }

            //创建新的警告
            //创建一个警告对象，往entity对象里面填写报警信息
            AlarmEntity alarm = new AlarmEntity();
            alarm.setAlarmType(alarmType);
            alarm.setAlarmValue(temperature);
            alarm.setStatus(AlarmStatus.ACTIVE);
            alarm.setMessage(alarmType == AlarmType.TEMPERATURE_HIGH ? "温度过高" : "温度过低");
            alarm.setCreateTime(LocalDateTime.now());

            alarmRepository.save(alarm);
            sendAlarmEmail(alarm);
        }
        else {
            //恢复处理分支
            //查询是否存在异常信息
            Optional<AlarmEntity> highAlarm = alarmRepository.findByAlarmTypeAndStatus(
                     AlarmType.TEMPERATURE_HIGH,
                    AlarmStatus.ACTIVE
            );
            Optional<AlarmEntity> lowAlarm = alarmRepository.findByAlarmTypeAndStatus(
                    AlarmType.TEMPERATURE_LOW,
                    AlarmStatus.ACTIVE
            );

            if (highAlarm.isPresent()) {
                AlarmEntity alarm = highAlarm.get();
                alarm.setStatus(AlarmStatus.RECOVERED);
                alarm.setRecoveryTime(LocalDateTime.now());

                alarmRepository.save(alarm);
            }
            else if (lowAlarm.isPresent()) {
                AlarmEntity alarm = lowAlarm.get();
                alarm.setStatus(AlarmStatus.RECOVERED);
                alarm.setRecoveryTime(LocalDateTime.now());

                alarmRepository.save(alarm);
            }
        }
    }
    public void handleHumidity(Double humidity){
        AlarmType alarmType = checkHumidity(humidity);
        if (alarmType != null){
            Optional<AlarmEntity> existAlarm = alarmRepository.findByAlarmTypeAndStatus(
                    alarmType,AlarmStatus.ACTIVE
            );
            if (existAlarm.isPresent()){
                return;
            }

            AlarmEntity alarm = new AlarmEntity();

            alarm.setAlarmType(alarmType);
            alarm.setAlarmValue(humidity);
            alarm.setStatus(AlarmStatus.ACTIVE);
            alarm.setMessage(alarmType == AlarmType.HUMIDITY_HIGH ? "湿度过高" : "湿度过低");
            alarm.setCreateTime(LocalDateTime.now());

            alarmRepository.save(alarm);
            sendAlarmEmail(alarm);
            //把entity对象交给repository，让他上传到数据库
        }
        else{
            Optional<AlarmEntity> HighHumidity = alarmRepository.findByAlarmTypeAndStatus(
                    AlarmType.HUMIDITY_HIGH,
                    AlarmStatus.ACTIVE);
            Optional<AlarmEntity> LowHumidity = alarmRepository.findByAlarmTypeAndStatus(
                    AlarmType.HUMIDITY_LOW,
                    AlarmStatus.ACTIVE);
            if (HighHumidity.isPresent()){
                AlarmEntity alarm = HighHumidity.get();
                alarm.setStatus(AlarmStatus.RECOVERED);
                alarm.setRecoveryTime(LocalDateTime.now());

                alarmRepository.save(alarm);
            }
            else if (LowHumidity.isPresent()){
                AlarmEntity alarm = LowHumidity.get();
                alarm.setStatus(AlarmStatus.RECOVERED);
                alarm.setRecoveryTime(LocalDateTime.now());

                alarmRepository.save(alarm);
            }
        }
    }
    public List<AlarmEntity> getAllAlarms() {
        return alarmRepository.findAll();
    }

    private void sendAlarmEmail(AlarmEntity alarm){
        String subject = "HomeIoT 异常告警通知";
        String content =
                "HomeIoT 检测到设备异常！\n\n" +
                        "告警类型：" + alarm.getAlarmType() + "\n" +
                        "告警内容：" + alarm.getMessage() + "\n" +
                        "当前数值：" + alarm.getAlarmValue() + "\n" +
                        "发生时间：" + alarm.getCreateTime() + "\n\n" +
                        "请及时检查室内环境。";
        try{
            emailService.sendAlarmEmail(subject, content);
            System.out.println("发送邮件成功");
        }
        catch (Exception e){
            System.out.println("发送邮件失败" + e.getMessage());
        }
    }
}
