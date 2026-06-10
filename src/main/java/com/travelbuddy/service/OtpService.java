package com.travelbuddy.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.Duration;

@Service
@RequiredArgsConstructor
@Slf4j
public class OtpService {

    private final RedisTemplate<String, String> redisTemplate;
    private static final SecureRandom RANDOM = new SecureRandom();

    public String generateAndStore(String target, String purpose) {
        String otp = String.format("%06d", RANDOM.nextInt(1_000_000));
        redisTemplate.opsForValue().set(key(target, purpose), otp, Duration.ofMinutes(10));
        log.info("OTP generated for {} purpose={}", target, purpose);
        return otp;
    }

    public boolean verify(String target, String purpose, String otp) {
        String stored = redisTemplate.opsForValue().get(key(target, purpose));
        if (otp.equals(stored)) {
            redisTemplate.delete(key(target, purpose));
            return true;
        }
        return false;
    }

    private String key(String target, String purpose) {
        return "otp:" + purpose + ":" + target;
    }
}
