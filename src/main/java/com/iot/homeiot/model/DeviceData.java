package com.iot.homeiot.model;

public class DeviceData {
    private String device;
    private int seq;
    private Double temp;
    private Double hum;
    private int raw;
    private int lightDigital;    
    private int pir;
    private int uptime;

    public String getDevice() {
        return device;
    }

    public void setDevice(String device) {
        this.device = device;
    }

    public int getSeq() {
        return seq;
    }

    public void setSeq(int seq) {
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

    public int getRaw() {
        return raw;
    }

    public void setRaw(int raw) {
        this.raw = raw;
    }

    public int getLightDigital() {
        return lightDigital;
    }

    public void setLightDigital(int lightDigital) {
        this.lightDigital = lightDigital;
    }

    public int getPir() {
        return pir;
    }

    public void setPir(int pir) {
        this.pir = pir;
    }

    public int getUptime() {
        return uptime;
    }

    public void setUptime(int uptime) {
        this.uptime = uptime;
    }

    @Override
    public String toString() {
        return "DeviceData{" +
                "device='" + device + '\'' +
                ", seq=" + seq +
                ", temp=" + temp +
                ", hum=" + hum +
                ", raw=" + raw +
                ", lightDigital=" + lightDigital +
                ", pir=" + pir +
                ", uptime=" + uptime +
                '}';
    }
}
