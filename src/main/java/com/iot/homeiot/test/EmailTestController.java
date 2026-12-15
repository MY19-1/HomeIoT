package com.iot.homeiot.test;

import com.iot.homeiot.service.EmailService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class EmailTestController {
    private final EmailService  emailService;

    public EmailTestController(EmailService emailService){
        this.emailService = emailService;
    }

    @GetMapping("/test/mail")
    public String sendEmail(){
        emailService.sendAlarmEmail(
                "HomeIoT异常警告信息",
                "当前室内温度过高，请注意安全！！"
        );

        System.out.println("邮件发送方法执行完成");
        return "邮件已发送成功";
    }
}
