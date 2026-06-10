package com.travelbuddy.dto.request;

import jakarta.validation.constraints.NotBlank;

public record OtpRequest(
        @NotBlank String target,
        @NotBlank String purpose
) {}
