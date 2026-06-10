package com.travelbuddy.dto.response;

import java.time.LocalDateTime;
import java.util.UUID;

public record MatchResponse(
        UUID matchId,
        UserResponse matchedUser,
        LocalDateTime matchedAt
) {}
