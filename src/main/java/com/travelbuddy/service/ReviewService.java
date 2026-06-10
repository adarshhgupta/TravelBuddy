package com.travelbuddy.service;

import com.travelbuddy.dto.request.CreateReviewRequest;
import com.travelbuddy.entity.*;
import com.travelbuddy.exception.BadRequestException;
import com.travelbuddy.exception.NotFoundException;
import com.travelbuddy.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final VendorRepository vendorRepository;
    private final TripRepository tripRepository;
    private final UserService userService;

    @Transactional
    public Review createReview(UUID reviewerId, CreateReviewRequest req) {
        if (req.reviewedUserId() == null && req.reviewedVendorId() == null)
            throw new BadRequestException("Must review a user or a vendor");

        User reviewer = userService.findById(reviewerId);
        User reviewedUser = req.reviewedUserId() != null ? userService.findById(req.reviewedUserId()) : null;
        Vendor reviewedVendor = req.reviewedVendorId() != null ?
                vendorRepository.findById(req.reviewedVendorId()).orElseThrow(() -> new NotFoundException("Vendor not found")) : null;
        Trip trip = req.tripId() != null ?
                tripRepository.findById(req.tripId()).orElseThrow(() -> new NotFoundException("Trip not found")) : null;

        return reviewRepository.save(Review.builder()
                .reviewer(reviewer)
                .reviewedUser(reviewedUser)
                .reviewedVendor(reviewedVendor)
                .trip(trip)
                .rating(req.rating())
                .comment(req.comment())
                .build());
    }

    public Page<Review> getUserReviews(UUID userId, Pageable pageable) {
        return reviewRepository.findByReviewedUserId(userId, pageable);
    }

    public Page<Review> getVendorReviews(UUID vendorId, Pageable pageable) {
        return reviewRepository.findByReviewedVendorId(vendorId, pageable);
    }
}
