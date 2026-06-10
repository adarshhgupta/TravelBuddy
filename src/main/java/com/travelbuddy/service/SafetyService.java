package com.travelbuddy.service;

import com.travelbuddy.dto.request.GuardianRequest;
import com.travelbuddy.dto.request.SosRequest;
import com.travelbuddy.entity.*;
import com.travelbuddy.exception.NotFoundException;
import com.travelbuddy.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class SafetyService {

    private final SosEventRepository sosEventRepository;
    private final GuardianRepository guardianRepository;
    private final UserService userService;

    @Transactional
    public SosEvent triggerSos(UUID userId, SosRequest req) {
        User user = userService.findById(userId);
        SosEvent event = sosEventRepository.save(SosEvent.builder()
                .user(user)
                .tripId(req.tripId())
                .latitude(req.latitude())
                .longitude(req.longitude())
                .build());

        List<Guardian> guardians = guardianRepository.findByUserId(userId);
        guardians.forEach(g -> log.info("ALERT: SOS from {} sent to guardian {} at {}",
                user.getName(), g.getContactPhone(), g.getContactName()));

        return event;
    }

    @Transactional
    public SosEvent resolveSos(UUID sosId) {
        SosEvent event = sosEventRepository.findById(sosId)
                .orElseThrow(() -> new NotFoundException("SOS event not found"));
        event.setStatus("RESOLVED");
        event.setResolvedAt(LocalDateTime.now());
        return sosEventRepository.save(event);
    }

    public List<Guardian> getGuardians(UUID userId) {
        return guardianRepository.findByUserId(userId);
    }

    @Transactional
    public Guardian addGuardian(UUID userId, GuardianRequest req) {
        User user = userService.findById(userId);
        return guardianRepository.save(Guardian.builder()
                .user(user)
                .contactName(req.contactName())
                .contactPhone(req.contactPhone())
                .build());
    }

    @Transactional
    public void removeGuardian(UUID guardianId, UUID userId) {
        Guardian guardian = guardianRepository.findById(guardianId)
                .orElseThrow(() -> new NotFoundException("Guardian not found"));
        if (!guardian.getUser().getId().equals(userId))
            throw new SecurityException("Cannot delete another user's guardian");
        guardianRepository.delete(guardian);
    }
}
