package com.travelbuddy.repository;

import com.travelbuddy.entity.Match;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface MatchRepository extends JpaRepository<Match, UUID> {
    @Query("SELECT m FROM Match m WHERE m.user1.id = :userId OR m.user2.id = :userId")
    List<Match> findAllByUserId(UUID userId);

    boolean existsByUser1IdAndUser2Id(UUID user1Id, UUID user2Id);
}
