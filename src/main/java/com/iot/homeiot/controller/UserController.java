package com.iot.homeiot.controller;

import com.iot.homeiot.dto.CaptchaVerifyRequest;
import com.iot.homeiot.dto.EmailCodeRequest;
import com.iot.homeiot.dto.LoginRequest;
import com.iot.homeiot.dto.RegisterRequest;
import com.iot.homeiot.entity.UserEntity;
import com.iot.homeiot.service.EmailCodeService;
import com.iot.homeiot.service.UserService;
import com.iot.homeiot.util.CaptchaUtil;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/user")
public class UserController {
    private final UserService userService;
    private final EmailCodeService emailCodeService;

    public  UserController(UserService userService, EmailCodeService emailCodeService) {
        this.userService=userService;
        this.emailCodeService=emailCodeService;
    }

    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request){

        // 验证邮箱验证码
        boolean verified = emailCodeService.verifyCode(
                request.getEmail(),
                request.getEmailCode()
        );

        if (!verified) {
            throw new RuntimeException("邮箱验证码错误或已过期");
        }

        userService.register(
                request.getUsername(),
                request.getPassword(),
                request.getEmail()
                );
        return "注册成功";
    }

    @PostMapping("/login")
    public String login(@RequestBody LoginRequest request, HttpSession session){

        //调用service验证用户
        UserEntity user = userService.login(
                request.getAccount(),
                request.getPassword()
        );
        //将用户身份保存到session
        session.setAttribute("userId",user.getId());
        session.setAttribute("userName",user.getUsername());

        //返回登录结果
        return "登录成功!";
    }

    @PostMapping("/logout")
    public String logout(HttpSession session){
        session.invalidate();
        return "退出登录成功";
    }

    @GetMapping("/status")
    public Map<String,Object> status(HttpSession session){
        Map<String,Object> result = new HashMap<>();

        Object userId = session.getAttribute("userId");
        Object userName = session.getAttribute("userName");

        result.put("loggedIn", userId != null);
        result.put("userName", userName);

        return result;
    }

    //生成验证码图片
    @GetMapping(value = "/captcha",produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<byte[]> getCaptcha(HttpSession session) throws IOException {
        //生成验证码随机符
        String code = CaptchaUtil.generateCode();

        //将答案保存到session
        session.setAttribute("captchaCode", code);
        session.setAttribute("captchaCreateTime", System.currentTimeMillis());

        //新的验证码生成后，旧的验证码失效
        session.removeAttribute("captchaVerifyFailed");

        //根据验证码生成图片，利用验证码工具
        BufferedImage image = CaptchaUtil.generateImage(code);

        //将图片转换成字节数组
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        ImageIO.write(image, "png", outputStream);

        //返回png图片
        return ResponseEntity.ok().contentType(MediaType.IMAGE_PNG).body(outputStream.toByteArray());
    }

    //验证码验证
    @PostMapping("/captcha/verify")
    public Map<String, Object> verifyCaptcha(
            @RequestBody CaptchaVerifyRequest request,
            HttpSession session) {

        Map<String, Object> result = new HashMap<>();

        //获取后端保存的正确答案和生成时间
        String code = (String) session.getAttribute("captchaCode");
        Long captchaTime = (Long) session.getAttribute("captchaCreateTime");

        //检查验证码是否存在是否过期
        if (code == null || captchaTime == null ||
                System.currentTimeMillis() - captchaTime > 120000) {

            session.removeAttribute("captchaCode");
            session.removeAttribute("captchaCreateTime");

            result.put("success", false);
            result.put("message", "图片验证码已过期，请重新获取");
            return result;
        }

        String inputCode = request.getCode();

        //图片验证码只能验证一次
        session.removeAttribute("captchaCode");
        session.removeAttribute("captchaCreateTime");

        if (inputCode == null ||
                !code.equalsIgnoreCase(inputCode.trim())) {

            result.put("success", false);
            result.put("message", "图片验证码错误，请重新获取");
            return result;
        }

        //保存验证成功的状态和时间
        session.setAttribute("captchaVerified", true);
        session.setAttribute("captchaVerifiedTime", System.currentTimeMillis());

        result.put("success", true);
        result.put("message", "图片验证码验证成功");

        return result;
    }

    @PostMapping("/sendEmailCode")
    public Map<String,Object> sendEmailCode(@RequestBody EmailCodeRequest request,HttpSession session){
        Map<String,Object> result = new HashMap<>();

        //获取图片验证码状态
        Boolean verified = (Boolean) session.getAttribute("captchaVerified");
        Long verifiedTime = (Long) session.getAttribute("captchaVerifiedTime");

        //判断图片验证码是否过期，是否有效
        if (!Boolean.TRUE.equals(verified)
                || verifiedTime == null
                || System.currentTimeMillis() - verifiedTime > 120000) {

            session.removeAttribute("captchaVerified");
            session.removeAttribute("captchaVerifiedTime");

            result.put("success", false);
            result.put("message", "请先完成图片验证码验证");
            return result;
        }

        //获取用户填写的邮箱
        String email = request.getEmail();

        if (email == null || email.trim().isEmpty()){
            result.put("success", false);
            result.put("message","邮箱不能为空");

            return result;
        }

        //发送邮箱验证码
        emailCodeService.sendEmailCode(email);

        session.removeAttribute("captchaVerified");
        session.removeAttribute("captchaVerifiedTime");

        result.put("success", true);
        result.put("message", "邮箱验证码发送成功");

        return result;
    }
}
