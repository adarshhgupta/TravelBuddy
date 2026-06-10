package com.travelbuddy.dto.request;

import jakarta.validation.constraints.NotBlank;

public record GuardianRequest(
        @NotBlank String contactName,
        @NotBlank String contactPhone
) {}
