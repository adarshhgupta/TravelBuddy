package com.travelbuddy.controller;

import com.travelbuddy.dto.request.GuardianRequest;
import com.travelbuddy.dto.request.SosRequest;
import com.travelbuddy.dto.response.ApiResponse;
import com.travelbuddy.entity.Guardian;
import com.travelbuddy.entity.SosEvent;
import com.travelbuddy.entity.User;
import com.travelbuddy.service.SafetyService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/safety")
@RequiredArgsConstructor
@Tag(name = "Safety")
public class SafetyController {

    private final SafetyService safetyService;

    @PostMapping("/sos")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<SosEvent> triggerSos(
            @RequestBody SosRequest req,
            @AuthenticationPrincipal User user) {
        return ApiResponse.ok("SOS triggered", safetyService.triggerSos(user.getId(), req));
    }

    @PutMapping("/sos/{sosId}/resolve")
    public ApiResponse<SosEvent> resolveSos(@PathVariable UUID sosId) {
        return ApiResponse.ok(safetyService.resolveSos(sosId));
    }

    @GetMapping("/guardians")
    public ApiResponse<List<Guardian>> getGuardians(@AuthenticationPrincipal User user) {
        return ApiResponse.ok(safetyService.getGuardians(user.getId()));
    }

    @PostMapping("/guardians")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<Guardian> addGuardian(
            @Valid @RequestBody GuardianRequest req,
            @AuthenticationPrincipal User user) {
        return ApiResponse.ok(safetyService.addGuardian(user.getId(), req));
    }

    @DeleteMapping("/guardians/{guardianId}")
    public ApiResponse<Void> removeGuardian(
            @PathVariable UUID guardianId,
            @AuthenticationPrincipal User user) {
        safetyService.removeGuardian(guardianId, user.getId());
        return ApiResponse.ok("Guardian removed", null);
    }
}
