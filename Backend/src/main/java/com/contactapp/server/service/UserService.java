package com.contactapp.server.service;

import com.contactapp.server.dto.UpdateProfileRequest;
import com.contactapp.server.entity.User;
import com.contactapp.server.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    // Helper to get currently logged in user
    public User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
    }

    public void updateProfile(UpdateProfileRequest request) {
        var user = getCurrentUser();
        // Only update if the value is not null/empty
        if (request.getFirstname() != null && !request.getFirstname().isEmpty()) {
            user.setFirstname(request.getFirstname());
        }
        if (request.getLastname() != null && !request.getLastname().isEmpty()) {
            user.setLastname(request.getLastname());
        }
        userRepository.save(user);
    }
}