package com.travelbuddy.dto.request;

import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record CreateBookingRequest(
        @NotNull UUID tripId,
        @NotNull UUID packageId
) {}
