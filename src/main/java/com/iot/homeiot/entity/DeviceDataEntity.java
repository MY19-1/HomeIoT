package com.iot.homeiot.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "device_data")
public class DeviceDataEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)  //自增主键机制
    private long id;

    private String device;
    private Integer seq;
    private Double temp;
    private Double hum;
    private Integer raw;
    private Integer lightDigital;
    private Integer pir;
    private Integer uptime;
    private LocalDateTime createTime;

    public DeviceDataEntity() {
    }

    public String getDevice() {
        return device;
    }

    public void setDevice(String device) {
        this.device = device;
    }

    public Integer getSeq() {
        return seq;
    }

    public void setSeq(Integer seq) {
        this.seq = seq;
    }

    public Double getTemp() {
        return temp;
    }

    public void setTemp(Double temp) {
        this.temp = temp;
    }

    public Double getHum() {
        return hum;
    }

    public void setHum(Double hum) {
        this.hum = hum;
    }

    public Integer getRaw() {
        return raw;
    }

    public void setRaw(Integer raw) {
        this.raw = raw;
    }

    public Integer getLightDigital() {
        return lightDigital;
    }

    public void setLightDigital(Integer lightDigital) {
        this.lightDigital = lightDigital;
    }

    public Integer getPir() {
        return pir;
    }

    public void setPir(Integer pir) {
        this.pir = pir;
    }

    public Integer getUptime() {
        return uptime;
    }

    public void setUptime(Integer uptime) {
        this.uptime = uptime;
    }

    public LocalDateTime getCreateTime() {
        return createTime;
    }

    public void setCreateTime(LocalDateTime createTime) {
        this.createTime = createTime;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }
}
