package com.travelbuddy.repository;

import com.travelbuddy.entity.Package;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Repository
public interface PackageRepository extends JpaRepository<Package, UUID> {
    List<Package> findByVendorId(UUID vendorId);

    @Query("""
        SELECT p FROM Package p
        WHERE p.isActive = true
        AND (:destination IS NULL OR LOWER(p.destination) LIKE LOWER(CONCAT('%', :destination, '%')))
        AND (:date IS NULL OR (p.availableFrom <= :date AND p.availableTo >= :date))
    """)
    Page<Package> searchPackages(String destination, LocalDate date, Pageable pageable);
}
