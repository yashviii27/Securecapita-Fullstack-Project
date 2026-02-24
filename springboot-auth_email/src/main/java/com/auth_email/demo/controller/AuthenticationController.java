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
@RequestMapping("/api/authentication")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class AuthenticationController {

    private final UserRepository userRepository;
    private final LoginActivityRepository loginActivityRepository;

    // ================= GET SETTINGS =================
    @GetMapping("/settings")
    public ResponseEntity<?> getSettings(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return ResponseEntity.ok(
                Map.of(
                        "twoFactorEnabled", user.getTwoFactorEnabled(),
                        "showActivityLogs", user.getShowActivityLogs()
                )
        );
    }

    // ================= UPDATE SETTINGS =================
    @PutMapping("/settings")
    public ResponseEntity<?> updateSettings(
            @RequestBody Map<String, Boolean> request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (request.containsKey("twoFactorEnabled")) {
            user.setTwoFactorEnabled(request.get("twoFactorEnabled"));
        }

        if (request.containsKey("showActivityLogs")) {
            user.setShowActivityLogs(request.get("showActivityLogs"));
        }

        userRepository.save(user);

        return ResponseEntity.ok(
                Map.of("success", true, "message", "Settings updated")
        );
    }

    // ================= GET LOGIN ACTIVITIES =================
    @GetMapping("/activities")
    public ResponseEntity<?> getActivities(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (Boolean.FALSE.equals(user.getShowActivityLogs())) {
            return ResponseEntity.ok(
                    Map.of(
                            "success", false,
                            "data", null
                    )
            );
        }

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "data",
                        loginActivityRepository
                                .findByUserOrderByTimestampDesc(user)
                )
        );
    }
}
