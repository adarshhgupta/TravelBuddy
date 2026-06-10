package com.travelbuddy.controller;

import com.travelbuddy.dto.request.CreateBookingRequest;
import com.travelbuddy.dto.request.PaymentInitiateRequest;
import com.travelbuddy.dto.response.ApiResponse;
import com.travelbuddy.entity.Booking;
import com.travelbuddy.entity.Payment;
import com.travelbuddy.entity.User;
import com.travelbuddy.service.BookingService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@Tag(name = "Booking & Payments")
public class BookingController {

    private final BookingService bookingService;

    @PostMapping("/bookings")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<Booking> createBooking(
            @Valid @RequestBody CreateBookingRequest req,
            @AuthenticationPrincipal User user) {
        return ApiResponse.ok(bookingService.createBooking(user.getId(), req));
    }

    @GetMapping("/bookings/{id}")
    public ApiResponse<Booking> getBooking(@PathVariable UUID id) {
        return ApiResponse.ok(bookingService.getBooking(id));
    }

    @PostMapping("/bookings/{id}/cancel")
    public ApiResponse<Void> cancelBooking(
            @PathVariable UUID id,
            @AuthenticationPrincipal User user) {
        bookingService.cancelBooking(id, user.getId());
        return ApiResponse.ok("Booking cancelled", null);
    }

    @PostMapping("/payments/initiate")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<Payment> initiatePayment(
            @Valid @RequestBody PaymentInitiateRequest req,
            @AuthenticationPrincipal User user) {
        return ApiResponse.ok(bookingService.initiatePayment(user.getId(), req));
    }

    @PostMapping("/payments/webhook")
    public void paymentWebhook(@RequestBody Map<String, String> payload) {
        bookingService.handlePaymentWebhook(payload.get("paymentId"), payload.get("status"));
    }

    @GetMapping("/payments/{bookingId}/status")
    public ApiResponse<List<Payment>> getPaymentStatus(@PathVariable UUID bookingId) {
        return ApiResponse.ok(bookingService.getPaymentsByBooking(bookingId));
    }
}
