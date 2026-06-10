package com.travelbuddy.dto.response;

import com.travelbuddy.enums.BadgeTier;
import com.travelbuddy.enums.GroupStatus;

import java.time.LocalDate;
import java.util.UUID;

public record GroupResponse(
        UUID id,
        String name,
        String description,
        String destination,
        LocalDate startDate,
        LocalDate endDate,
        int maxMembers,
        int currentMembers,
        boolean isWomenOnly,
        BadgeTier minBadgeTier,
        GroupStatus status,
        UserResponse createdBy
) {}
