package com.iot.homeiot.service;

import com.iot.homeiot.entity.EmailCodeInfoEntity;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class EmailCodeService {
    //随机验证码字符集合
    private static final String CHARACTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    //随机数生成器
    private static final SecureRandom RANDOM = new SecureRandom();

    //保存邮箱和验证码信息
    private final Map<String, EmailCodeInfoEntity> codeInfoEntityMap = new ConcurrentHashMap<>();

    //注入邮箱发送方法
    private final EmailService emailService;
    public EmailCodeService(EmailService emailService){
        this.emailService = emailService;
    }

    //生成6位随机验证码
    private String generateCode(){

        StringBuilder code = new StringBuilder();

        for (int i = 0; i < 6; i++) {
            int index = RANDOM.nextInt(CHARACTERS.length());
            code.append(CHARACTERS.charAt(index));
        }

        return code.toString();
    }

    //发送邮箱验证码
    public void sendEmailCode(String email){
        //统一邮箱格式
        email = email.trim();

        //生成验证码
        String code = generateCode();

        //邮件标题和内容
        String topic = "HomeIoT邮箱验证码";
        String content = "您的注册验证码为：" + code + ",5分钟内有效，请勿泄露给他人";

        //调用邮箱发送工具
        emailService.sendEmail(email,topic,content);

        //保存验证码和生成时间
        EmailCodeInfoEntity info = new EmailCodeInfoEntity(
                code,
                LocalDateTime.now()
        );
        codeInfoEntityMap.put(email, info);
    }

    //验证用户输入的验证码是否正确
    public boolean verifyCode(String email,String inputCode){
        //获取邮箱生成的验证码
        EmailCodeInfoEntity userInputCode =  codeInfoEntityMap.get(email);

        //判断是否发送过验证码
        if (userInputCode == null){
            return false;
        }

        //判断验证码是否过期
        if (LocalDateTime.now().isAfter(userInputCode.getSendTime().plusMinutes(5))){
            codeInfoEntityMap.remove(email);
            return false;
        }

        //判断用户输入的验证码和生成的验证码是否相同
        if (!userInputCode.getCode().equals(inputCode.trim()) || inputCode == null){
            return false;
        }
        codeInfoEntityMap.remove(email);

        return true;
    }
}
