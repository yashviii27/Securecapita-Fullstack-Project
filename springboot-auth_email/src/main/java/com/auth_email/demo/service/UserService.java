package com.auth_email.demo.service;

import com.auth_email.demo.dto.LoginRequest;
import com.auth_email.demo.dto.RegisterRequest;
import com.auth_email.demo.entity.User;
import com.auth_email.demo.entity.LoginActivity;
import com.auth_email.demo.repository.UserRepository;
import com.auth_email.demo.repository.LoginActivityRepository;
import com.auth_email.demo.util.OtpUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import jakarta.servlet.http.HttpServletRequest;


import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

import com.auth_email.demo.repository.UserProfileRepository;
import com.auth_email.demo.dto.ProfileUpdateRequest;
import com.auth_email.demo.dto.ProfileResponse;
import com.auth_email.demo.entity.UserProfile;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private LoginActivityRepository loginActivityRepository;

    @Autowired
    private UserProfileRepository userProfileRepository;


    // =========================
    // REGISTER
    // =========================
    public String register(RegisterRequest request){

        Optional<User> existing =
                userRepository.findByEmail(request.getEmail());

        if(existing.isPresent()){
            throw new RuntimeException("Email already exists");
        }

        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setEmailVerified(false);

        user.setEnabled(true);
        user.setAccountNonLocked(true);
        user.setTwoFactorEnabled(false); // default OFF

        String otp = OtpUtil.generateOtp();
        user.setVerificationCode(otp);

        userRepository.save(user);

        emailService.sendOtp(user.getEmail(), otp);

        return "User registered successfully. OTP sent to your email.";
    }


    // =========================
    // LOGIN WITH 2FA SUPPORT
    // =========================
    public String login(LoginRequest request, HttpServletRequest httpRequest) {

        Optional<User> optionalUser =
                userRepository.findByEmail(request.getEmail());

        if (optionalUser.isEmpty()) {
            throw new RuntimeException("Invalid email or password");
        }

        User user = optionalUser.get();

        // Password check
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            saveLoginActivity(user, httpRequest, "FAILED");
            throw new RuntimeException("Invalid email or password");
        }

        // Email verified check
        if (!user.isEmailVerified()) {
            saveLoginActivity(user, httpRequest, "FAILED");
            throw new RuntimeException("Please verify your email first");
        }

        // Account enabled check
        if (!user.isEnabled()) {
            saveLoginActivity(user, httpRequest, "FAILED");
            throw new RuntimeException("Account is disabled");
        }

        // Account lock check
        if (!user.isAccountNonLocked()) {
            saveLoginActivity(user, httpRequest, "FAILED");
            throw new RuntimeException("Account is locked");
        }

        // =========================
        // 🔥 TWO FACTOR CHECK
        // =========================
        if (Boolean.TRUE.equals(user.getTwoFactorEnabled())) {

            String otp = OtpUtil.generateOtp();

            user.setTwoFactorCode(otp);
            user.setTwoFactorExpiry(LocalDateTime.now().plusMinutes(5));

            userRepository.save(user);

            // Replace this with real SMS service (Twilio)
            System.out.println("2FA OTP: " + otp);

            saveLoginActivity(user, httpRequest, "2FA_REQUIRED");

            return "2FA_REQUIRED";
        }

        // SUCCESS LOGIN (No 2FA)
        saveLoginActivity(user, httpRequest, "SUCCESS");

        return "LOGIN_SUCCESS";
    }


    // =========================
    // VERIFY 2FA OTP
    // =========================
    public String verifyTwoFactor(String email, String otp, HttpServletRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getTwoFactorCode() == null ||
                user.getTwoFactorExpiry().isBefore(LocalDateTime.now())) {

            throw new RuntimeException("OTP expired");
        }

        if (!user.getTwoFactorCode().equals(otp)) {
            saveLoginActivity(user, request, "FAILED_2FA");
            throw new RuntimeException("Invalid OTP");
        }

        // Clear 2FA data
        user.setTwoFactorCode(null);
        user.setTwoFactorExpiry(null);

        userRepository.save(user);

        saveLoginActivity(user, request, "SUCCESS");

        return "LOGIN_SUCCESS";
    }


    // =========================
    // FORGOT PASSWORD
    // =========================
    public String forgotPassword(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = UUID.randomUUID().toString();

        user.setResetToken(token);
        user.setResetTokenExpiry(LocalDateTime.now().plusMinutes(15));

        userRepository.save(user);

        emailService.sendResetPasswordEmail(user.getEmail(), token);

        return "Reset password link sent to email";
    }


    // =========================
    // RESET PASSWORD
    // =========================
    public String resetPassword(String token, String password, String confirmPassword) {

        User user = userRepository.findByResetToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid token"));

        if (user.getResetTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Token expired");
        }

        if (!password.equals(confirmPassword)) {
            throw new RuntimeException("Passwords do not match");
        }

        user.setPassword(passwordEncoder.encode(password));
        user.setResetToken(null);
        user.setResetTokenExpiry(null);

        userRepository.save(user);

        return "Password reset successful";
    }


    // =========================
    // SAVE LOGIN ACTIVITY
    // =========================
    private void saveLoginActivity(User user,
                                   HttpServletRequest request,
                                   String type) {

        LoginActivity activity = LoginActivity.builder()
                .user(user)
                .ip(request.getRemoteAddr())
                .device(request.getHeader("User-Agent"))
                .type(type)
                .timestamp(LocalDateTime.now())
                .build();

        loginActivityRepository.save(activity);
    }

    // =========================
// CHANGE PASSWORD
// =========================
    public String changePassword(
            String email,
            String currentPassword,
            String newPassword,
            String confirmPassword
    ) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 1️⃣ Check current password
        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new RuntimeException("Current password is incorrect");
        }

        // 2️⃣ Check new & confirm match
        if (!newPassword.equals(confirmPassword)) {
            throw new RuntimeException("New passwords do not match");
        }

        // 3️⃣ Prevent same password reuse
        if (passwordEncoder.matches(newPassword, user.getPassword())) {
            throw new RuntimeException("New password must be different from current password");
        }

        // 4️⃣ Save new password
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        return "Password changed successfully";
    }

    public void updateProfile(String email, ProfileUpdateRequest dto) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 🔥 Get existing profile OR create new
        UserProfile profile = userProfileRepository
                .findByUser(user)
                .orElseGet(() -> {
                    UserProfile newProfile = new UserProfile();
                    newProfile.setUser(user);
                    return newProfile;
                });

        profile.setPhone(dto.getPhone());
        profile.setAddress(dto.getAddress());
        profile.setJobTitle(dto.getJobTitle());
        profile.setBio(dto.getBio());

        userProfileRepository.save(profile);
    }

    public ProfileResponse getProfile(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserProfile profile = userProfileRepository
                .findByUser(user)
                .orElse(null);

        return new ProfileResponse(
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                profile != null ? profile.getPhone() : null,
                profile != null ? profile.getAddress() : null,
                profile != null ? profile.getJobTitle() : null,
                profile != null ? profile.getBio() : null,
                profile != null ? profile.getPhoto() : null
        );
    }
}
