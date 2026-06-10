package com.travelbuddy.service;

import com.travelbuddy.dto.request.*;
import com.travelbuddy.dto.response.AuthResponse;
import com.travelbuddy.dto.response.UserResponse;
import com.travelbuddy.entity.RefreshToken;
import com.travelbuddy.entity.User;
import com.travelbuddy.exception.BadRequestException;
import com.travelbuddy.exception.NotFoundException;
import com.travelbuddy.repository.RefreshTokenRepository;
import com.travelbuddy.repository.UserRepository;
import com.travelbuddy.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final OtpService otpService;

    @Value("${app.jwt.refresh-token-expiry-ms}")
    private long refreshExpiryMs;

    @Transactional
    public AuthResponse register(RegisterRequest req) {
        if (req.email() != null && userRepository.existsByEmail(req.email()))
            throw new BadRequestException("Email already registered");
        if (req.phone() != null && userRepository.existsByPhone(req.phone()))
            throw new BadRequestException("Phone already registered");

        User user = User.builder()
                .name(req.name())
                .email(req.email())
                .phone(req.phone())
                .passwordHash(passwordEncoder.encode(req.password()))
                .build();
        userRepository.save(user);
        return buildAuthResponse(user);
    }

    @Transactional
    public AuthResponse login(LoginRequest req) {
        User user = userRepository.findByEmail(req.identifier())
                .or(() -> userRepository.findByPhone(req.identifier()))
                .orElseThrow(() -> new NotFoundException("User not found"));

        if (!passwordEncoder.matches(req.password(), user.getPasswordHash()))
            throw new BadRequestException("Invalid credentials");

        return buildAuthResponse(user);
    }

    @Transactional
    public AuthResponse refreshToken(String token) {
        RefreshToken rt = refreshTokenRepository.findByToken(token)
                .orElseThrow(() -> new BadRequestException("Invalid refresh token"));

        if (rt.getRevoked() || rt.getExpiresAt().isBefore(LocalDateTime.now()))
            throw new BadRequestException("Refresh token expired or revoked");

        rt.setRevoked(true);
        refreshTokenRepository.save(rt);
        return buildAuthResponse(rt.getUser());
    }

    @Transactional
    public void logout(UUID userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new NotFoundException("User not found"));
        refreshTokenRepository.revokeAllByUser(user);
    }

    private AuthResponse buildAuthResponse(User user) {
        String accessToken = jwtService.generateAccessToken(user.getId(), user.getEmail());
        String refreshToken = UUID.randomUUID().toString();

        refreshTokenRepository.save(RefreshToken.builder()
                .user(user)
                .token(refreshToken)
                .expiresAt(LocalDateTime.now().plusSeconds(refreshExpiryMs / 1000))
                .build());

        return new AuthResponse(accessToken, refreshToken, toResponse(user));
    }

    public static UserResponse toResponse(User u) {
        return new UserResponse(u.getId(), u.getName(), u.getEmail(), u.getPhone(),
                u.getBio(), u.getProfilePhotoUrl(), u.getTrustScore(), u.getBadgeTier());
    }
}
