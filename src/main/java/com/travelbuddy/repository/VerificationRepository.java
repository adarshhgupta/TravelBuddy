package com.travelbuddy.repository;

import com.travelbuddy.entity.Verification;
import com.travelbuddy.enums.VerificationType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface VerificationRepository extends JpaRepository<Verification, UUID> {
    List<Verification> findByUserId(UUID userId);
    boolean existsByUserIdAndType(UUID userId, VerificationType type);
}
