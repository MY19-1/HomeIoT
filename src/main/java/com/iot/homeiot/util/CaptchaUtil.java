
package com.iot.homeiot.util;

import java.awt.*;
import java.awt.image.BufferedImage;
import java.security.SecureRandom;

public class CaptchaUtil {

    // 使用安全随机数生成器
    private static final SecureRandom RANDOM = new SecureRandom();

    // 验证码字符，排除容易混淆的字符
    private static final String CHARACTERS =
            "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    // 生成4位验证码
    public static String generateCode() {
        StringBuilder code = new StringBuilder();

        for (int i = 0; i < 4; i++) {
            int index = RANDOM.nextInt(CHARACTERS.length());
            code.append(CHARACTERS.charAt(index));
        }

        return code.toString();
    }

    // 根据验证码生成图片
    public static BufferedImage generateImage(String code) {

        int width = 130;
        int height = 45;

        BufferedImage image = new BufferedImage(
                width, height, BufferedImage.TYPE_INT_RGB
        );

        Graphics2D graphics = image.createGraphics();

        // 设置背景
        graphics.setColor(Color.WHITE);
        graphics.fillRect(0, 0, width, height);

        // 设置抗锯齿，让文字更平滑
        graphics.setRenderingHint(
                RenderingHints.KEY_ANTIALIASING,
                RenderingHints.VALUE_ANTIALIAS_ON
        );

        // 绘制干扰线
        for (int i = 0; i < 5; i++) {
            graphics.setColor(new Color(
                    RANDOM.nextInt(200),
                    RANDOM.nextInt(200),
                    RANDOM.nextInt(200)
            ));

            int x1 = RANDOM.nextInt(width);
            int y1 = RANDOM.nextInt(height);
            int x2 = RANDOM.nextInt(width);
            int y2 = RANDOM.nextInt(height);

            graphics.drawLine(x1, y1, x2, y2);
        }

        // 绘制验证码文字
        graphics.setFont(new Font("Arial", Font.BOLD, 28));

        for (int i = 0; i < code.length(); i++) {
            graphics.setColor(new Color(
                    RANDOM.nextInt(100),
                    RANDOM.nextInt(100),
                    RANDOM.nextInt(100)
            ));

            graphics.drawString(
                    String.valueOf(code.charAt(i)),
                    15 + i * 28,
                    32
            );
        }

        graphics.dispose();

        return image;
    }
}
