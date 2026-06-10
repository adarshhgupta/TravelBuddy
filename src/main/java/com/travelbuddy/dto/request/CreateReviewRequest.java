package com.travelbuddy.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.util.UUID;

public record CreateReviewRequest(
        UUID reviewedUserId,
        UUID reviewedVendorId,
        UUID tripId,
        @NotNull @DecimalMin("1.0") @DecimalMax("5.0") BigDecimal rating,
        String comment
) {}
