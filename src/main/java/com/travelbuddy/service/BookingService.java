package com.travelbuddy.service;

import com.travelbuddy.dto.request.CreateBookingRequest;
import com.travelbuddy.dto.request.PaymentInitiateRequest;
import com.travelbuddy.entity.*;
import com.travelbuddy.enums.BookingStatus;
import com.travelbuddy.enums.PaymentStatus;
import com.travelbuddy.exception.BadRequestException;
import com.travelbuddy.exception.NotFoundException;
import com.travelbuddy.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final TripRepository tripRepository;
    private final PackageRepository packageRepository;
    private final PaymentRepository paymentRepository;
    private final UserService userService;

    @Transactional
    public Booking createBooking(UUID userId, CreateBookingRequest req) {
        Trip trip = tripRepository.findById(req.tripId())
                .orElseThrow(() -> new NotFoundException("Trip not found"));
        Package pkg = packageRepository.findById(req.packageId())
                .orElseThrow(() -> new NotFoundException("Package not found"));
        User user = userService.findById(userId);

        return bookingRepository.save(Booking.builder()
                .trip(trip)
                .travelPackage(pkg)
                .bookedBy(user)
                .totalAmount(pkg.getPricePerPerson())
                .build());
    }

    public Booking getBooking(UUID id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Booking not found"));
    }

    @Transactional
    public void cancelBooking(UUID bookingId, UUID userId) {
        Booking booking = getBooking(bookingId);
        if (!booking.getBookedBy().getId().equals(userId))
            throw new BadRequestException("Not your booking");
        booking.setStatus(BookingStatus.CANCELLED);
        bookingRepository.save(booking);
    }

    @Transactional
    public Payment initiatePayment(UUID userId, PaymentInitiateRequest req) {
        Booking booking = getBooking(req.bookingId());
        User user = userService.findById(userId);
        return paymentRepository.save(Payment.builder()
                .booking(booking)
                .user(user)
                .amount(req.amount())
                .gateway(req.gateway())
                .gatewayOrderId("ORDER_" + UUID.randomUUID().toString().substring(0, 8).toUpperCase())
                .build());
    }

    @Transactional
    public void handlePaymentWebhook(String gatewayPaymentId, String status) {
        paymentRepository.findByGatewayPaymentId(gatewayPaymentId).ifPresent(p -> {
            p.setStatus("SUCCESS".equals(status) ? PaymentStatus.SUCCESS : PaymentStatus.FAILED);
            if (PaymentStatus.SUCCESS == p.getStatus()) {
                p.getBooking().setStatus(BookingStatus.CONFIRMED);
                bookingRepository.save(p.getBooking());
            }
            paymentRepository.save(p);
        });
    }

    public List<Payment> getPaymentsByBooking(UUID bookingId) {
        return paymentRepository.findByBookingId(bookingId);
    }
}
