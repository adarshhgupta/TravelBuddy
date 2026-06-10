package com.travelbuddy.dto.request;

import com.travelbuddy.enums.BadgeTier;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

import java.time.LocalDate;

public record CreateGroupRequest(
        @NotBlank String name,
        String description,
        String destination,
        LocalDate startDate,
        LocalDate endDate,
        @Min(2) Integer maxMembers,
        Boolean isWomenOnly,
        BadgeTier minBadgeTier
) {}
