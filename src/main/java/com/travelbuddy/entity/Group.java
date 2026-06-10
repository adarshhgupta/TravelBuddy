package com.travelbuddy.entity;

import com.travelbuddy.enums.BadgeTier;
import com.travelbuddy.enums.GroupStatus;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "groups")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Group {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 200)
    private String destination;

    private LocalDate startDate;
    private LocalDate endDate;

    @Column(name = "max_members")
    private Integer maxMembers = 10;

    @Column(name = "is_women_only")
    private Boolean isWomenOnly = false;

    @Enumerated(EnumType.STRING)
    @Column(name = "min_badge_tier", length = 20)
    private BadgeTier minBadgeTier = BadgeTier.BASIC;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private GroupStatus status = GroupStatus.OPEN;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by")
    private User createdBy;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
