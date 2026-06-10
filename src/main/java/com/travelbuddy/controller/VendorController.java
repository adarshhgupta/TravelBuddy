package com.travelbuddy.controller;

import com.travelbuddy.dto.response.ApiResponse;
import com.travelbuddy.entity.Package;
import com.travelbuddy.entity.Vendor;
import com.travelbuddy.exception.NotFoundException;
import com.travelbuddy.repository.PackageRepository;
import com.travelbuddy.repository.VendorRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@Tag(name = "Vendors & Packages")
public class VendorController {

    private final VendorRepository vendorRepository;
    private final PackageRepository packageRepository;

    @GetMapping("/vendors")
    public ApiResponse<Page<Vendor>> getVendors(Pageable pageable) {
        return ApiResponse.ok(vendorRepository.findByVerifiedTrue(pageable));
    }

    @GetMapping("/vendors/{id}")
    public ApiResponse<Vendor> getVendor(@PathVariable UUID id) {
        return ApiResponse.ok(vendorRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Vendor not found")));
    }

    @GetMapping("/vendors/{id}/packages")
    public ApiResponse<List<Package>> getPackagesByVendor(@PathVariable UUID id) {
        return ApiResponse.ok(packageRepository.findByVendorId(id));
    }

    @GetMapping("/packages")
    public ApiResponse<Page<Package>> searchPackages(
            @RequestParam(required = false) String destination,
            @RequestParam(required = false) LocalDate date,
            Pageable pageable) {
        return ApiResponse.ok(packageRepository.searchPackages(destination, date, pageable));
    }

    @GetMapping("/packages/{id}")
    public ApiResponse<Package> getPackage(@PathVariable UUID id) {
        return ApiResponse.ok(packageRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Package not found")));
    }
}
