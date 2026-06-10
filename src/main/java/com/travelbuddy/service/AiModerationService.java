package com.travelbuddy.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
@Slf4j
public class AiModerationService {

    private final RestTemplate restTemplate = new RestTemplate();
    private final String moderationUrl;

    public AiModerationService(@Value("${app.ai.moderation-url}") String moderationUrl) {
        this.moderationUrl = moderationUrl;
    }

    public boolean isFlagged(String content) {
        try {
            var response = restTemplate.postForObject(moderationUrl,
                    Map.of("text", content), Map.class);
            return response != null && Boolean.TRUE.equals(response.get("flagged"));
        } catch (Exception e) {
            log.warn("AI moderation unavailable: {}", e.getMessage());
            return false;
        }
    }
}
