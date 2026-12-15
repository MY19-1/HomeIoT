package com.iot.homeiot.entity;

import java.time.LocalDateTime;

public class EmailCodeInfoEntity {
    private String code;
    private LocalDateTime sendTime;

    public EmailCodeInfoEntity(String code, LocalDateTime sendTime) {
        this.code = code;
        this.sendTime = sendTime;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public LocalDateTime getSendTime() {
        return sendTime;
    }

    public void setSendTime(LocalDateTime sendTime) {
        this.sendTime = sendTime;
    }
}
