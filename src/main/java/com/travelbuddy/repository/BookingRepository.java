package com.travelbuddy.repository;

import com.travelbuddy.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface BookingRepository extends JpaRepository<Booking, UUID> {
    List<Booking> findByTripId(UUID tripId);
    List<Booking> findByBookedById(UUID userId);
}
