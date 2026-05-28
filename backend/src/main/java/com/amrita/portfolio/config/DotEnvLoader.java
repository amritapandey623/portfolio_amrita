package com.amrita.portfolio.config;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

/**
 * Loads key=value pairs from a local {@code .env} file into system properties so
 * {@code ${MONGODB_URI}} in application.yml resolves without exporting variables manually.
 * Does not override existing environment variables / system properties.
 */
public final class DotEnvLoader {

    private DotEnvLoader() {
    }

    public static void load() {
        Path[] candidates = new Path[] {
                Path.of(".env"),
                Path.of("backend", ".env"),
        };
        for (Path path : candidates) {
            if (Files.isRegularFile(path)) {
                loadFile(path);
                return;
            }
        }
    }

    private static void loadFile(Path path) {
        try {
            Files.lines(path).forEach(DotEnvLoader::applyLine);
        } catch (IOException ignored) {
            // optional file
        }
    }

    private static void applyLine(String raw) {
        String line = raw.trim();
        if (line.isEmpty() || line.startsWith("#")) {
            return;
        }
        int eq = line.indexOf('=');
        if (eq <= 0) {
            return;
        }
        String key = line.substring(0, eq).trim();
        String value = line.substring(eq + 1).trim();
        if (key.isEmpty()) {
            return;
        }
        if (System.getenv(key) != null) {
            return;
        }
        if (System.getProperty(key) != null) {
            return;
        }
        System.setProperty(key, value);
    }
}
