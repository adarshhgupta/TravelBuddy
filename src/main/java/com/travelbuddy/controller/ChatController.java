package com.travelbuddy.controller;

import com.travelbuddy.dto.request.SendMessageRequest;
import com.travelbuddy.dto.response.ApiResponse;
import com.travelbuddy.dto.response.MessageResponse;
import com.travelbuddy.entity.User;
import com.travelbuddy.service.ChatService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.UUID;

@RestController
@RequestMapping("/api/chats")
@RequiredArgsConstructor
@Tag(name = "Chat")
public class ChatController {

    private final ChatService chatService;

    @GetMapping("/{chatId}/messages")
    public ApiResponse<Page<MessageResponse>> getMessages(
            @PathVariable UUID chatId,
            Pageable pageable) {
        return ApiResponse.ok(chatService.getMessages(chatId, pageable));
    }

    @PostMapping("/{chatId}/messages")
    public ApiResponse<MessageResponse> sendMessage(
            @PathVariable UUID chatId,
            @Valid @RequestBody SendMessageRequest req,
            @AuthenticationPrincipal User user) {
        return ApiResponse.ok(chatService.sendMessage(chatId, user.getId(), req));
    }

    @DeleteMapping("/{chatId}/messages/{msgId}")
    public ApiResponse<Void> deleteMessage(
            @PathVariable UUID chatId,
            @PathVariable UUID msgId,
            @AuthenticationPrincipal User user) {
        chatService.deleteMessage(msgId, user.getId());
        return ApiResponse.ok("Message deleted", null);
    }

    @MessageMapping("/chat/{conversationId}")
    public void handleWebSocketMessage(
            @DestinationVariable UUID conversationId,
            @Payload SendMessageRequest req,
            Principal principal) {
        // WebSocket handler — authentication handled by JwtChannelInterceptor in production
    }
}
