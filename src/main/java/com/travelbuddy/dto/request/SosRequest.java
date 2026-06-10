package com.travelbuddy.dto.request;

import java.math.BigDecimal;
import java.util.UUID;

public record SosRequest(
        UUID tripId,
        BigDecimal latitude,
        BigDecimal longitude
) {}
