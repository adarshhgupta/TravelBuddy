package com.travelbuddy.entity;

import com.travelbuddy.enums.SwipeAction;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "swipes", uniqueConstraints = @UniqueConstraint(columnNames = {"swiper_id","swiped_id"}))
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Swipe {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "swiper_id")
    private User swiper;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "swiped_id")
    private User swiped;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private SwipeAction action;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
