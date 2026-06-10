package com.travelbuddy.controller;

import com.travelbuddy.dto.request.CreateReviewRequest;
import com.travelbuddy.dto.response.ApiResponse;
import com.travelbuddy.entity.Review;
import com.travelbuddy.entity.User;
import com.travelbuddy.service.ReviewService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
@Tag(name = "Reviews")
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping("/user")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<Review> reviewUser(
            @Valid @RequestBody CreateReviewRequest req,
            @AuthenticationPrincipal User user) {
        return ApiResponse.ok(reviewService.createReview(user.getId(), req));
    }

    @PostMapping("/vendor")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<Review> reviewVendor(
            @Valid @RequestBody CreateReviewRequest req,
            @AuthenticationPrincipal User user) {
        return ApiResponse.ok(reviewService.createReview(user.getId(), req));
    }

    @GetMapping("/user/{userId}")
    public ApiResponse<Page<Review>> getUserReviews(@PathVariable UUID userId, Pageable pageable) {
        return ApiResponse.ok(reviewService.getUserReviews(userId, pageable));
    }

    @GetMapping("/vendor/{vendorId}")
    public ApiResponse<Page<Review>> getVendorReviews(@PathVariable UUID vendorId, Pageable pageable) {
        return ApiResponse.ok(reviewService.getVendorReviews(vendorId, pageable));
    }
}
