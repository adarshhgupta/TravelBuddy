package com.travelbuddy.repository;

import com.travelbuddy.entity.SosEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SosEventRepository extends JpaRepository<SosEvent, UUID> {
    List<SosEvent> findByUserIdAndStatus(UUID userId, String status);
}
