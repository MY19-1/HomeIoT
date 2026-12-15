package com.iot.homeiot.service;

import com.iot.homeiot.entity.DeviceDataEntity;
import com.iot.homeiot.model.DeviceData;
import com.iot.homeiot.repository.DeviceDataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
public class DeviceService {
    //保存最新数据
    private DeviceData latestData;

    //保存上一次的上报数据的时间
    private LocalDateTime lastUpdateTime;

    //离线判断阈值：5s
    private static final long OFFLINE_THRESHOLD = 5;

    private final DeviceDataRepository deviceDataRepository;
    private final AlarmService alarmService;

    public DeviceService(AlarmService alarmService, DeviceDataRepository deviceDataRepository) {
        this.alarmService = alarmService;
        this.deviceDataRepository = deviceDataRepository;
    }

    //更新数据
    public void updateDeviceData(DeviceData data){
        DeviceDataEntity entity = new DeviceDataEntity();

        entity.setDevice(data.getDevice());
        entity.setHum(data.getHum());
        entity.setTemp(data.getTemp());
        entity.setRaw(data.getRaw());
        entity.setLightDigital(data.getLightDigital());
        entity.setPir(data.getPir());
        entity.setSeq(data.getSeq());
        entity.setUptime(data.getUptime());

        entity.setCreateTime(LocalDateTime.now());
        deviceDataRepository.save(entity);

        // 温度异常检测
        alarmService.handleTemperature(data.getTemp());

        // 湿度异常检测
        alarmService.handleHumidity(data.getHum());

        this.latestData = data;
        this.lastUpdateTime = LocalDateTime.now();

    }

    //分页查询
    public Page<DeviceDataEntity> getHistory(Pageable pageable){
        Pageable sortPageable = PageRequest.of(
                pageable.getPageNumber(),
                pageable.getPageSize(),
                Sort.by(Sort.Direction.DESC, "createTime")
        );
        return deviceDataRepository.findAll(pageable);
    }

    //获取最新数据
    public DeviceData getLatestData(){
        return latestData;
    }

    //获取最后一次上报时间
    public LocalDateTime getLastUpdateTime(){
        return lastUpdateTime;
    }

    //判断设备状态
    public String getDeviceStatus(){
        if (lastUpdateTime == null){ //代表从未收到设备返回的数据
            return "未连接";
        }

        //计算距离上次上报相差几秒
        long seconds = Duration.between(
                lastUpdateTime,
                LocalDateTime.now()
        ).getSeconds();

        if (seconds < OFFLINE_THRESHOLD){
            return "在线";
        }
        return "离线";
    }

    //获取温度平均值，最大值和最小值，以及数据数量
    //因为repository是接口，所以我们要先注入
    @Autowired
    private DeviceDataRepository deviceRepository;
    public Map<String, Object> getTemperatureStatistics() {
        Map<String,Object> response = new HashMap<>();
        response.put("MaxTemp",deviceRepository.getMaxTemperature());
        response.put("MinTemp",deviceRepository.getMinTemperature());
        response.put("AverageTemp",deviceRepository.getAverageTemperature());
        response.put("Count",deviceRepository.getCount());

        return  response;
    }
}
