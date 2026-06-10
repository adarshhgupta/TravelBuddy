package com.travelbuddy.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank String name,
        String email,
        String phone,
        @NotBlank @Size(min = 8) String password
) {}
