package com.travelbuddy.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.util.UUID;

public record PaymentInitiateRequest(
        @NotNull UUID bookingId,
        @NotNull BigDecimal amount,
        @NotBlank String gateway
) {}
