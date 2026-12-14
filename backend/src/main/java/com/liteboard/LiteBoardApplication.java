package com.liteboard;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * LiteBoard 后端启动类。
 * 放在根包 com.liteboard 下，组件扫描会自动覆盖所有子包。
 */
@SpringBootApplication
public class LiteBoardApplication {

    public static void main(String[] args) {
        SpringApplication.run(LiteBoardApplication.class, args);
    }
}
