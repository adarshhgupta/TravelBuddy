package com.travelbuddy.controller;

import com.travelbuddy.dto.request.*;
import com.travelbuddy.dto.response.ApiResponse;
import com.travelbuddy.dto.response.AuthResponse;
import com.travelbuddy.entity.User;
import com.travelbuddy.service.AuthService;
import com.travelbuddy.service.OtpService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Auth")
public class AuthController {

    private final AuthService authService;
    private final OtpService otpService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Register a new user")
    public ApiResponse<AuthResponse> register(@Valid @RequestBody RegisterRequest req) {
        return ApiResponse.ok(authService.register(req));
    }

    @PostMapping("/login")
    @Operation(summary = "Login with email/phone + password")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest req) {
        return ApiResponse.ok(authService.login(req));
    }

    @PostMapping("/otp/send")
    @Operation(summary = "Send OTP to phone or email")
    public ApiResponse<Void> sendOtp(@Valid @RequestBody OtpRequest req) {
        otpService.generateAndStore(req.target(), req.purpose());
        return ApiResponse.ok("OTP sent", null);
    }

    @PostMapping("/otp/verify")
    @Operation(summary = "Verify OTP")
    public ApiResponse<Boolean> verifyOtp(@Valid @RequestBody OtpVerifyRequest req) {
        boolean valid = otpService.verify(req.target(), req.purpose(), req.otp());
        return ApiResponse.ok(valid ? "OTP verified" : "Invalid OTP", valid);
    }

    @PostMapping("/refresh-token")
    @Operation(summary = "Refresh access token")
    public ApiResponse<AuthResponse> refresh(@RequestBody String refreshToken) {
        return ApiResponse.ok(authService.refreshToken(refreshToken));
    }

    @PostMapping("/logout")
    @Operation(summary = "Logout and revoke tokens")
    public ApiResponse<Void> logout(@AuthenticationPrincipal User user) {
        authService.logout(user.getId());
        return ApiResponse.ok("Logged out", null);
    }
}
