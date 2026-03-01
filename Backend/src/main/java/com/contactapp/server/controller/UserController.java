package com.contactapp.server.controller;

import com.contactapp.server.dto.UpdateProfileRequest;
import com.contactapp.server.entity.User;
import com.contactapp.server.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {

    private final UserService service;

    @GetMapping
    public ResponseEntity<User> getUserProfile() {
        return ResponseEntity.ok(service.getCurrentUser());
    }

    @PutMapping
    public ResponseEntity<Void> updateUserProfile(@Valid @RequestBody UpdateProfileRequest request) {
        service.updateProfile(request);
        return ResponseEntity.ok().build();
    }
}