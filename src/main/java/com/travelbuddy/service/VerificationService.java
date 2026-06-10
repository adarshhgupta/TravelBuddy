package com.travelbuddy.service;

import com.travelbuddy.entity.User;
import com.travelbuddy.entity.Verification;
import com.travelbuddy.enums.BadgeTier;
import com.travelbuddy.enums.VerificationStatus;
import com.travelbuddy.enums.VerificationType;
import com.travelbuddy.repository.UserRepository;
import com.travelbuddy.repository.VerificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class VerificationService {

    private final VerificationRepository verificationRepository;
    private final UserRepository userRepository;
    private final UserService userService;

    @Transactional
    public Verification submitVerification(UUID userId, VerificationType type, String documentUrl) {
        User user = userService.findById(userId);
        Verification v = verificationRepository.save(Verification.builder()
                .user(user)
                .type(type)
                .documentUrl(documentUrl)
                .status(VerificationStatus.PENDING)
                .build());
        approveAndUpdateBadge(v.getId());
        return v;
    }

    @Transactional
    public void approveAndUpdateBadge(UUID verificationId) {
        Verification v = verificationRepository.findById(verificationId).orElseThrow();
        v.setStatus(VerificationStatus.APPROVED);
        v.setVerifiedAt(LocalDateTime.now());
        verificationRepository.save(v);

        User user = v.getUser();
        List<Verification> approved = verificationRepository.findByUserId(user.getId()).stream()
                .filter(vr -> vr.getStatus() == VerificationStatus.APPROVED).toList();

        long count = approved.stream().map(Verification::getType).distinct().count();
        if (count >= 3) user.setBadgeTier(BadgeTier.PLATINUM);
        else if (count >= 2) user.setBadgeTier(BadgeTier.GOLD);
        else user.setBadgeTier(BadgeTier.BASIC);

        userRepository.save(user);
    }

    public List<Verification> getVerifications(UUID userId) {
        return verificationRepository.findByUserId(userId);
    }
}
