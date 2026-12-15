package com.iot.homeiot.service;

import com.iot.homeiot.entity.UserEntity;
import com.iot.homeiot.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder bCryptPasswordEncoder;

    public UserService(UserRepository userRepository, BCryptPasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.bCryptPasswordEncoder = passwordEncoder;
    }

    public void register(String username,String password,String email){
        //检查账号是否存在
        if (userRepository.existsByUsername(username)) {
            throw new IllegalArgumentException("此账户已创建");
        }

        //检查邮箱是否存在
        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("此邮箱已被注册");
        }

        //对密码进行哈希处理
        String passwordHash = bCryptPasswordEncoder.encode(password);

        //创建用户实体对象
        UserEntity user = new UserEntity();

        user.setUsername(username);
        user.setEmail(email);
        user.setPasswordHash(passwordHash);
        user.setCreateTime(LocalDateTime.now());
        user.setStatus(1);

        //保存用户
        userRepository.save(user);
    }

    public UserEntity login(String account,String password){

        //声明一个变量，用来接收数据库查询出来的用户对象
        UserEntity user;

        if (account.contains("@")){
            user = userRepository.findByEmail(account).orElse(null);
        }
        else {
            user = userRepository.findByUsername(account).orElse(null);
        }

        //用户不存在
        if (user == null){
            throw new RuntimeException("您输入的账号或邮箱尚未注册");
        }

        //判断账号是否有效
        if (!Integer.valueOf(1).equals(user.getStatus())){
            throw new RuntimeException("此账号已禁止使用");
        }

        //验证密码
        if (!bCryptPasswordEncoder.matches(password,user.getPasswordHash())){
            throw new RuntimeException("您输入的密码有误！请重新输入");
        }
        return user;
    }
}
