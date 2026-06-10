package com.travelbuddy.service;

import com.travelbuddy.dto.response.UserResponse;
import com.travelbuddy.entity.User;
import com.travelbuddy.exception.NotFoundException;
import com.travelbuddy.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public UserResponse getUser(UUID id) {
        return AuthService.toResponse(findById(id));
    }

    @Transactional
    public UserResponse updateProfile(UUID id, String name, String bio, String gender) {
        User user = findById(id);
        if (name != null) user.setName(name);
        if (bio != null) user.setBio(bio);
        if (gender != null) user.setGender(gender);
        return AuthService.toResponse(userRepository.save(user));
    }

    @Transactional
    public void deactivate(UUID id) {
        User user = findById(id);
        user.setIsActive(false);
        userRepository.save(user);
    }

    public User findById(UUID id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("User not found: " + id));
    }
}
