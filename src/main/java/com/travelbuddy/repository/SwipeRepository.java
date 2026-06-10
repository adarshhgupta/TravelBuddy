package com.travelbuddy.repository;

import com.travelbuddy.entity.Swipe;
import com.travelbuddy.enums.SwipeAction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface SwipeRepository extends JpaRepository<Swipe, UUID> {
    Optional<Swipe> findBySwiperIdAndSwipedId(UUID swiperId, UUID swipedId);
    boolean existsBySwiperIdAndSwipedIdAndAction(UUID swiperId, UUID swipedId, SwipeAction action);
}
