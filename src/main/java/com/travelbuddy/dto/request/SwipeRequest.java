package com.travelbuddy.dto.request;

import com.travelbuddy.enums.SwipeAction;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record SwipeRequest(
        @NotNull UUID targetUserId,
        @NotNull SwipeAction action
) {}
