package com.travelbuddy.service;

import com.travelbuddy.dto.request.SwipeRequest;
import com.travelbuddy.dto.response.MatchResponse;
import com.travelbuddy.dto.response.UserResponse;
import com.travelbuddy.entity.*;
import com.travelbuddy.enums.SwipeAction;
import com.travelbuddy.exception.BadRequestException;
import com.travelbuddy.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DiscoverService {

    private final UserRepository userRepository;
    private final SwipeRepository swipeRepository;
    private final MatchRepository matchRepository;
    private final NotificationService notificationService;

    public List<UserResponse> getFeed(UUID currentUserId, int page, int size) {
        return userRepository.findAll(PageRequest.of(page, size)).stream()
                .filter(u -> !u.getId().equals(currentUserId))
                .filter(u -> !swipeRepository.existsBySwiperIdAndSwipedIdAndAction(currentUserId, u.getId(), SwipeAction.PASS))
                .map(AuthService::toResponse)
                .toList();
    }

    @Transactional
    public boolean swipe(UUID swiperId, SwipeRequest req) {
        if (swiperId.equals(req.targetUserId()))
            throw new BadRequestException("Cannot swipe on yourself");

        User swiper = userRepository.findById(swiperId).orElseThrow();
        User swiped = userRepository.findById(req.targetUserId()).orElseThrow();

        swipeRepository.findBySwiperIdAndSwipedId(swiperId, req.targetUserId())
                .ifPresent(s -> { throw new BadRequestException("Already swiped on this user"); });

        swipeRepository.save(Swipe.builder().swiper(swiper).swiped(swiped).action(req.action()).build());

        if (req.action() == SwipeAction.LIKE || req.action() == SwipeAction.SUPERLIKE) {
            boolean mutual = swipeRepository.existsBySwiperIdAndSwipedIdAndAction(
                    req.targetUserId(), swiperId, SwipeAction.LIKE) ||
                    swipeRepository.existsBySwiperIdAndSwipedIdAndAction(
                            req.targetUserId(), swiperId, SwipeAction.SUPERLIKE);

            if (mutual && !matchRepository.existsByUser1IdAndUser2Id(swiperId, req.targetUserId())) {
                matchRepository.save(Match.builder().user1(swiper).user2(swiped).build());
                notificationService.sendMatchNotification(swiper, swiped);
                return true;
            }
        }
        return false;
    }

    public List<MatchResponse> getMatches(UUID userId) {
        return matchRepository.findAllByUserId(userId).stream()
                .map(m -> {
                    User other = m.getUser1().getId().equals(userId) ? m.getUser2() : m.getUser1();
                    return new MatchResponse(m.getId(), AuthService.toResponse(other), m.getCreatedAt());
                }).toList();
    }
}
