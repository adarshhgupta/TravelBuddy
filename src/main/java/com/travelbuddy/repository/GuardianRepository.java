package com.travelbuddy.repository;

import com.travelbuddy.entity.Guardian;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface GuardianRepository extends JpaRepository<Guardian, UUID> {
    List<Guardian> findByUserId(UUID userId);
}
