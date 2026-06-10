package com.travelbuddy.entity;

import com.travelbuddy.enums.VerificationStatus;
import com.travelbuddy.enums.VerificationType;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "verifications")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Verification {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(length = 30, nullable = false)
    private VerificationType type;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private VerificationStatus status = VerificationStatus.PENDING;

    @Column(name = "document_url", length = 500)
    private String documentUrl;

    private LocalDateTime verifiedAt;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
