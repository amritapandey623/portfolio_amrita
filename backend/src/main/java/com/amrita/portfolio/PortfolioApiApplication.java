package com.amrita.portfolio;

import com.amrita.portfolio.config.DotEnvLoader;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class PortfolioApiApplication {

    public static void main(String[] args) {
        DotEnvLoader.load();
        // Prefer this project's MONGODB_URI (e.g. from backend/.env). A machine-wide
        // SPRING_DATA_MONGODB_URI can otherwise override application.yml and break startup.
        applyMongoUriFromProjectEnv();
        SpringApplication.run(PortfolioApiApplication.class, args);
    }

    private static void applyMongoUriFromProjectEnv() {
        String uri = firstNonBlank(System.getProperty("MONGODB_URI"), System.getenv("MONGODB_URI"));
        if (uri != null && !uri.isBlank()) {
            System.setProperty("spring.data.mongodb.uri", uri.trim());
        }
    }

    private static String firstNonBlank(String a, String b) {
        if (a != null && !a.isBlank()) {
            return a;
        }
        if (b != null && !b.isBlank()) {
            return b;
        }
        return null;
    }
}
