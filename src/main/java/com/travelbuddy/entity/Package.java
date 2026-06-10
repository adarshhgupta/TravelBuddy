package com.travelbuddy.entity;

import com.travelbuddy.enums.BadgeTier;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "packages")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Package {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vendor_id")
    private Vendor vendor;

    @Column(nullable = false, length = 200)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 200)
    private String destination;

    @Column(name = "duration_days")
    private Integer durationDays;

    @Column(name = "price_per_person", precision = 12, scale = 2)
    private BigDecimal pricePerPerson;

    @Column(columnDefinition = "TEXT[]")
    private List<String> inclusions;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private BadgeTier tier = BadgeTier.BASIC;

    private LocalDate availableFrom;
    private LocalDate availableTo;

    @Column(name = "is_active")
    private Boolean isActive = true;

    @CreationTimestamp
    private LocalDateTime createdAt;
}
