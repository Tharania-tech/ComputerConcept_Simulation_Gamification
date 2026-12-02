package com.computinglab;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "com.computinglab")
public class ComputingLabApplication {
    public static void main(String[] args) {
        SpringApplication.run(ComputingLabApplication.class, args);
    }
}
