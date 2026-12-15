package com.iot.homeiot.repository;

import com.iot.homeiot.entity.DeviceDataEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface DeviceDataRepository extends JpaRepository<DeviceDataEntity,Long> {
    @Query("SELECT AVG(d.temp) FROM DeviceDataEntity d")
    Double getAverageTemperature();

    @Query("SELECT MAX(d.temp) FROM DeviceDataEntity d")
    Double getMaxTemperature();

    @Query("SELECT MIN(d.temp) FROM DeviceDataEntity d")
    Double getMinTemperature();

    @Query("SELECT COUNT(d) FROM DeviceDataEntity d")
    Long getCount();
}
