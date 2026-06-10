package com.travelbuddy.repository;

import com.travelbuddy.entity.Review;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface ReviewRepository extends JpaRepository<Review, UUID> {
    Page<Review> findByReviewedUserId(UUID userId, Pageable pageable);
    Page<Review> findByReviewedVendorId(UUID vendorId, Pageable pageable);
}
