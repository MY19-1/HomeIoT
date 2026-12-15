package com.iot.homeiot.repository;

import com.iot.homeiot.Enums.AlarmStatus;
import com.iot.homeiot.Enums.AlarmType;
import com.iot.homeiot.entity.AlarmEntity;
import com.iot.homeiot.service.AlarmService;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface AlarmRepository extends JpaRepository<AlarmEntity,Long> {
    Optional<AlarmEntity> findByAlarmTypeAndStatus(
            AlarmType alarmType,
            AlarmStatus alarmStatus
    );
}
