package com.travelbuddy.controller;

import com.travelbuddy.dto.response.ApiResponse;
import com.travelbuddy.entity.Notification;
import com.travelbuddy.entity.User;
import com.travelbuddy.service.NotificationService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@Tag(name = "Notifications")
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping
    public ApiResponse<Page<Notification>> getNotifications(
            @AuthenticationPrincipal User user,
            Pageable pageable) {
        return ApiResponse.ok(notificationService.getNotifications(user.getId(), pageable));
    }

    @PutMapping("/{id}/read")
    public ApiResponse<Void> markRead(@PathVariable UUID id) {
        notificationService.markRead(id);
        return ApiResponse.ok("Marked as read", null);
    }

    @PutMapping("/read-all")
    public ApiResponse<Void> markAllRead(@AuthenticationPrincipal User user) {
        notificationService.markAllRead(user.getId());
        return ApiResponse.ok("All notifications marked as read", null);
    }
}
