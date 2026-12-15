package com.iot.homeiot.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender javaMailSender){
        this.mailSender = javaMailSender;
    }

    //编写发送邮件的方法
    //这两个读取配置中的发件邮箱和收件邮箱
    @Value("${spring.mail.username}")
    private String sender;

    @Value("${homeiot.mail.receiver}")
    private String receiver;

    //发送邮件的方法

    public void sendAlarmEmail(String subject, String content) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(sender);
        message.setTo(receiver);
        message.setSubject(subject);
        message.setText(content);
        // 发送邮件
        mailSender.send(message);
    }

    public void sendEmail(String email , String subject, String content) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(sender);
        message.setTo(email);
        message.setSubject(subject);
        message.setText(content);
        mailSender.send(message);
    }

}
