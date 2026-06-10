package com.travelbuddy.service;

import com.travelbuddy.entity.Notification;
import com.travelbuddy.entity.User;
import com.travelbuddy.enums.NotificationType;
import com.travelbuddy.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final SimpMessagingTemplate messagingTemplate;

    public Page<Notification> getNotifications(UUID userId, Pageable pageable) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId, pageable);
    }

    @Transactional
    public void markRead(UUID notificationId) {
        notificationRepository.findById(notificationId).ifPresent(n -> {
            n.setIsRead(true);
            notificationRepository.save(n);
        });
    }

    @Transactional
    public void markAllRead(UUID userId) {
        notificationRepository.markAllReadByUserId(userId);
    }

    @Async
    public void sendMatchNotification(User user1, User user2) {
        push(user1, NotificationType.MATCH, "New match!", "You matched with " + user2.getName());
        push(user2, NotificationType.MATCH, "New match!", "You matched with " + user1.getName());
    }

    @Async
    public void push(User user, NotificationType type, String title, String body) {
        Notification n = notificationRepository.save(Notification.builder()
                .user(user).type(type).title(title).body(body).build());
        messagingTemplate.convertAndSendToUser(user.getId().toString(), "/queue/notifications", n);
    }
}
