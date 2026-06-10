package com.travelbuddy.repository;

import com.travelbuddy.entity.Group;
import com.travelbuddy.enums.GroupStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface GroupRepository extends JpaRepository<Group, UUID> {

    @Query("""
        SELECT g FROM Group g
        WHERE g.status = :status
        AND (:destination IS NULL OR LOWER(g.destination) LIKE LOWER(CONCAT('%', :destination, '%')))
        AND (:womenOnly IS NULL OR g.isWomenOnly = :womenOnly)
    """)
    Page<Group> searchGroups(GroupStatus status, String destination, Boolean womenOnly, Pageable pageable);
}
