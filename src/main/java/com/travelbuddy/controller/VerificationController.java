package com.travelbuddy.controller;

import com.travelbuddy.dto.response.ApiResponse;
import com.travelbuddy.entity.User;
import com.travelbuddy.entity.Verification;
import com.travelbuddy.enums.VerificationType;
import com.travelbuddy.service.VerificationService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/verification")
@RequiredArgsConstructor
@Tag(name = "Verification")
public class VerificationController {

    private final VerificationService verificationService;

    @PostMapping("/govt-id")
    public ApiResponse<Verification> submitGovtId(
            @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal User user) {
        return ApiResponse.ok(verificationService.submitVerification(
                user.getId(), VerificationType.GOVT_ID, "s3://placeholder/" + file.getOriginalFilename()));
    }

    @PostMapping("/selfie")
    public ApiResponse<Verification> submitSelfie(
            @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal User user) {
        return ApiResponse.ok(verificationService.submitVerification(
                user.getId(), VerificationType.SELFIE, "s3://placeholder/" + file.getOriginalFilename()));
    }

    @PostMapping("/college-id")
    public ApiResponse<Verification> submitCollegeId(
            @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal User user) {
        return ApiResponse.ok(verificationService.submitVerification(
                user.getId(), VerificationType.COLLEGE_ID, "s3://placeholder/" + file.getOriginalFilename()));
    }

    @GetMapping("/{userId}/status")
    public ApiResponse<List<Verification>> getStatus(@PathVariable UUID userId) {
        return ApiResponse.ok(verificationService.getVerifications(userId));
    }
}
