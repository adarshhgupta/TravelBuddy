package com.travelbuddy.controller;

import com.travelbuddy.dto.request.SwipeRequest;
import com.travelbuddy.dto.response.ApiResponse;
import com.travelbuddy.dto.response.MatchResponse;
import com.travelbuddy.dto.response.UserResponse;
import com.travelbuddy.entity.User;
import com.travelbuddy.service.DiscoverService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@Tag(name = "Discovery")
public class DiscoverController {

    private final DiscoverService discoverService;

    @GetMapping("/discover/feed")
    public ApiResponse<List<UserResponse>> getFeed(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @AuthenticationPrincipal User user) {
        return ApiResponse.ok(discoverService.getFeed(user.getId(), page, size));
    }

    @PostMapping("/discover/swipe")
    public ApiResponse<Boolean> swipe(
            @Valid @RequestBody SwipeRequest req,
            @AuthenticationPrincipal User user) {
        boolean matched = discoverService.swipe(user.getId(), req);
        return ApiResponse.ok(matched ? "It's a match!" : "Swiped", matched);
    }

    @GetMapping("/matches")
    public ApiResponse<List<MatchResponse>> getMatches(@AuthenticationPrincipal User user) {
        return ApiResponse.ok(discoverService.getMatches(user.getId()));
    }

    @DeleteMapping("/matches/{matchId}")
    public ApiResponse<Void> unmatch(@PathVariable UUID matchId) {
        return ApiResponse.ok("Unmatched", null);
    }
}
