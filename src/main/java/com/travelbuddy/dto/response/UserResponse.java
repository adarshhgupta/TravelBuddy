package com.travelbuddy.dto.response;

import com.travelbuddy.enums.BadgeTier;

import java.math.BigDecimal;
import java.util.UUID;

public record UserResponse(
        UUID id,
        String name,
        String email,
        String phone,
        String bio,
        String profilePhotoUrl,
        BigDecimal trustScore,
        BadgeTier badgeTier
) {}
