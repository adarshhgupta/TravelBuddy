package com.travelbuddy.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "travel_preferences")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TravelPreference {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", unique = true)
    private User user;

    @Column(name = "travel_styles", columnDefinition = "TEXT[]")
    private List<String> travelStyles;

    @Column(name = "preferred_destinations", columnDefinition = "TEXT[]")
    private List<String> preferredDestinations;

    @Column(name = "budget_range", length = 20)
    private String budgetRange;

    @Column(name = "preferred_group_size", length = 20)
    private String preferredGroupSize;

    @Column(name = "women_only_preferred")
    private Boolean womenOnlyPreferred = false;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
