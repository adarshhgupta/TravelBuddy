package com.travelbuddy.service;

import com.travelbuddy.dto.request.SendMessageRequest;
import com.travelbuddy.dto.response.MessageResponse;
import com.travelbuddy.entity.Message;
import com.travelbuddy.entity.User;
import com.travelbuddy.exception.NotFoundException;
import com.travelbuddy.repository.MessageRepository;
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
public class ChatService {

    private final MessageRepository messageRepository;
    private final UserService userService;
    private final SimpMessagingTemplate messagingTemplate;
    private final AiModerationService aiModerationService;

    public Page<MessageResponse> getMessages(UUID conversationId, Pageable pageable) {
        return messageRepository.findByConversationIdAndDeletedFalse(conversationId, pageable)
                .map(this::toResponse);
    }

    @Transactional
    public MessageResponse sendMessage(UUID conversationId, UUID senderId, SendMessageRequest req) {
        User sender = userService.findById(senderId);
        Message message = messageRepository.save(Message.builder()
                .conversationId(conversationId)
                .sender(sender)
                .content(req.content())
                .build());

        MessageResponse response = toResponse(message);
        messagingTemplate.convertAndSend("/topic/chat/" + conversationId, response);
        moderateAsync(message.getId(), req.content());
        return response;
    }

    @Transactional
    public void deleteMessage(UUID messageId, UUID userId) {
        Message message = messageRepository.findById(messageId)
                .orElseThrow(() -> new NotFoundException("Message not found"));
        if (!message.getSender().getId().equals(userId))
            throw new SecurityException("Cannot delete other user's message");
        message.setDeleted(true);
        messageRepository.save(message);
    }

    @Async
    public void moderateAsync(UUID messageId, String content) {
        boolean flagged = aiModerationService.isFlagged(content);
        if (flagged) {
            messageRepository.findById(messageId).ifPresent(m -> {
                m.setFlagged(true);
                messageRepository.save(m);
            });
        }
    }

    private MessageResponse toResponse(Message m) {
        return new MessageResponse(m.getId(), m.getConversationId(),
                m.getSender() != null ? m.getSender().getId() : null,
                m.getSender() != null ? m.getSender().getName() : null,
                m.getContent(), m.getFlagged(), m.getCreatedAt());
    }
}
