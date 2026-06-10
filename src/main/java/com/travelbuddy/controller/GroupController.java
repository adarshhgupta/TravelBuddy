package com.travelbuddy.controller;

import com.travelbuddy.dto.request.CreateGroupRequest;
import com.travelbuddy.dto.response.ApiResponse;
import com.travelbuddy.dto.response.GroupResponse;
import com.travelbuddy.entity.GroupJoinRequest;
import com.travelbuddy.entity.User;
import com.travelbuddy.service.GroupService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/groups")
@RequiredArgsConstructor
@Tag(name = "Groups")
public class GroupController {

    private final GroupService groupService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<GroupResponse> createGroup(
            @Valid @RequestBody CreateGroupRequest req,
            @AuthenticationPrincipal User user) {
        return ApiResponse.ok(groupService.createGroup(user.getId(), req));
    }

    @GetMapping
    public ApiResponse<Page<GroupResponse>> searchGroups(
            @RequestParam(required = false) String destination,
            @RequestParam(required = false) Boolean womenOnly,
            Pageable pageable) {
        return ApiResponse.ok(groupService.searchGroups(destination, womenOnly, pageable));
    }

    @GetMapping("/{id}")
    public ApiResponse<GroupResponse> getGroup(@PathVariable UUID id) {
        return ApiResponse.ok(groupService.getGroup(id));
    }

    @PostMapping("/{id}/join-request")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<Void> requestJoin(
            @PathVariable UUID id,
            @AuthenticationPrincipal User user) {
        groupService.requestJoin(user.getId(), id);
        return ApiResponse.ok("Join request sent", null);
    }

    @GetMapping("/{id}/join-requests")
    public ApiResponse<List<GroupJoinRequest>> getPendingRequests(@PathVariable UUID id) {
        return ApiResponse.ok(groupService.getPendingRequests(id));
    }

    @PutMapping("/{id}/join-requests/{reqId}")
    public ApiResponse<Void> resolveJoinRequest(
            @PathVariable UUID id,
            @PathVariable UUID reqId,
            @RequestParam boolean approve,
            @AuthenticationPrincipal User user) {
        groupService.resolveJoinRequest(reqId, user.getId(), approve);
        return ApiResponse.ok(approve ? "Member approved" : "Request rejected", null);
    }

    @DeleteMapping("/{id}/members/{userId}")
    public ApiResponse<Void> removeMember(
            @PathVariable UUID id,
            @PathVariable UUID userId,
            @AuthenticationPrincipal User user) {
        groupService.removeMember(id, userId, user.getId());
        return ApiResponse.ok("Member removed", null);
    }
}
