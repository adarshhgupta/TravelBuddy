package com.travelbuddy.controller;

import com.travelbuddy.dto.response.ApiResponse;
import com.travelbuddy.dto.response.UserResponse;
import com.travelbuddy.entity.User;
import com.travelbuddy.service.UserService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@Tag(name = "Users")
public class UserController {

    private final UserService userService;

    @GetMapping("/{id}")
    public ApiResponse<UserResponse> getUser(@PathVariable UUID id) {
        return ApiResponse.ok(userService.getUser(id));
    }

    @PutMapping("/{id}/profile")
    public ApiResponse<UserResponse> updateProfile(
            @PathVariable UUID id,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String bio,
            @RequestParam(required = false) String gender,
            @AuthenticationPrincipal User currentUser) {
        return ApiResponse.ok(userService.updateProfile(id, name, bio, gender));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteUser(@PathVariable UUID id) {
        userService.deactivate(id);
        return ApiResponse.ok("Account deactivated", null);
    }
}
