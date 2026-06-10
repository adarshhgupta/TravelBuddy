package com.travelbuddy.dto.request;

import jakarta.validation.constraints.NotBlank;

public record OtpVerifyRequest(
        @NotBlank String target,
        @NotBlank String otp,
        @NotBlank String purpose
) {}
