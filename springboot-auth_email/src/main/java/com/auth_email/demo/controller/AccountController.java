package com.auth_email.demo.controller;

import com.auth_email.demo.entity.User;
import com.auth_email.demo.repository.LoginActivityRepository;
import com.auth_email.demo.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/account")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class AccountController {

    private final UserRepository userRepository;
    private final LoginActivityRepository loginActivityRepository;


    // ================= GET ACCOUNT =================
    @GetMapping("/me")
    public ResponseEntity<?> getAccount(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return ResponseEntity.ok(user);
    }


    // ================= UPDATE ACCOUNT =================
    @PutMapping("/me")
    public ResponseEntity<?> updateAccount(
            @RequestBody Map<String, Boolean> request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Update toggles safely
        if (request.containsKey("enabled")) {
            user.setEnabled(request.get("enabled"));
        }

        if (request.containsKey("accountNonLocked")) {
            user.setAccountNonLocked(request.get("accountNonLocked"));
        }

        if (request.containsKey("showActivityLogs")) {
            user.setShowActivityLogs(request.get("showActivityLogs"));
        }

        if (request.containsKey("twoFactorEnabled")) {
            user.setTwoFactorEnabled(request.get("twoFactorEnabled"));
        }

        userRepository.save(user);

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "message", "Account updated successfully"
                )
        );
    }


    // ================= LOGIN ACTIVITIES =================

}
