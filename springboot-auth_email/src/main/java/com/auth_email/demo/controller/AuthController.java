package com.auth_email.demo.controller;

import com.auth_email.demo.config.JwtUtil;
import com.auth_email.demo.dto.*;
import com.auth_email.demo.entity.User;
import com.auth_email.demo.repository.UserRepository;
import com.auth_email.demo.service.UserService;

import jakarta.validation.Valid;
import jakarta.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;
import java.time.LocalDateTime;


@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;


    // ================= REGISTER =================
    @PostMapping("/register")
    public ResponseEntity<?> register(
            @Valid @RequestBody RegisterRequest request
    ) {

        String result = userService.register(request);

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "message", result
                )
        );
    }


    // ================= LOGIN (UPDATED) =================
    @PostMapping("/login")
    public ResponseEntity<?> login(
            @Valid @RequestBody LoginRequest request,
            HttpServletRequest httpRequest
    ) {

        // Call updated service method
        String result = userService.login(request, httpRequest);

        Optional<User> optionalUser =
                userRepository.findByEmail(request.getEmail());

        if(optionalUser.isEmpty()){
            return ResponseEntity.badRequest()
                    .body(
                            Map.of(
                                    "success", false,
                                    "message", "User not found"
                            )
                    );
        }

        User user = optionalUser.get();

        String token =
                JwtUtil.generateToken(user.getEmail());

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "message", result,
                        "token", token,
                        "email", user.getEmail()
                )
        );
    }


    // ================= VERIFY OTP =================
    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(
            @Valid @RequestBody VerifyRequest request
    ) {

        Optional<User> optionalUser =
                userRepository.findByEmail(request.getEmail());

        if(optionalUser.isEmpty()){
            return ResponseEntity.badRequest()
                    .body(
                            Map.of(
                                    "success", false,
                                    "message", "User not found"
                            )
                    );
        }

        User user = optionalUser.get();

        if(user.getVerificationCode() == null){
            return ResponseEntity.badRequest()
                    .body(
                            Map.of(
                                    "success", false,
                                    "message", "No OTP found"
                            )
                    );
        }

        if(user.getVerificationCode()
                .equals(request.getOtp())){

            user.setEmailVerified(true);
            user.setVerificationCode(null);

            userRepository.save(user);

            return ResponseEntity.ok(
                    Map.of(
                            "success", true,
                            "message",
                            "Email verified successfully"
                    )
            );
        }

        return ResponseEntity.badRequest()
                .body(
                        Map.of(
                                "success", false,
                                "message", "Invalid OTP"
                        )
                );
    }


    // ================= FORGOT PASSWORD =================
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(
            @Valid @RequestBody ForgotPasswordRequest request
    ) {

        String result =
                userService.forgotPassword(request.getEmail());

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "message", result
                )
        );
    }


    // ================= RESET PASSWORD =================
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(
            @Valid @RequestBody ResetPasswordRequest request
    ) {

        String result =
                userService.resetPassword(
                        request.getToken(),
                        request.getPassword(),
                        request.getConfirmPassword()
                );

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "message", result
                )
        );
    }

    @PostMapping("/verify-2fa")
    public String verify2fa(
            @RequestParam String email,
            @RequestParam String code
    ) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getTwoFactorExpiry().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("OTP expired");
        }

        if (!user.getTwoFactorCode().equals(code)) {
            throw new RuntimeException("Invalid OTP");
        }

        user.setTwoFactorCode(null);
        user.setTwoFactorExpiry(null);

        userRepository.save(user);

        return "LOGIN_SUCCESS";
    }


}
