package com.auth_email.demo.controller;

import com.auth_email.demo.dto.ProfileResponse;
import com.auth_email.demo.dto.ProfileUpdateRequest;
import com.auth_email.demo.dto.ChangePasswordRequest;
import com.auth_email.demo.entity.User;
import com.auth_email.demo.entity.UserProfile;
import com.auth_email.demo.repository.UserRepository;
import com.auth_email.demo.repository.UserProfileRepository;
import com.auth_email.demo.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "http://localhost:4200")
public class ProfileController {

    private final UserRepository userRepository;
    private final UserProfileRepository userProfileRepository;
    private final UserService userService;

    public ProfileController(
            UserRepository userRepository,
            UserProfileRepository userProfileRepository,
            UserService userService
    ) {
        this.userRepository = userRepository;
        this.userProfileRepository = userProfileRepository;
        this.userService = userService;
    }

    // ================= FETCH PROFILE =================
    @GetMapping
    public ProfileResponse getProfile(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        UserProfile profile = userProfileRepository
                .findByUser(user)
                .orElse(null);

        String photoUrl = null;

        if (profile != null && profile.getPhoto() != null) {
            photoUrl = "http://localhost:8080/uploads/profile/" + profile.getPhoto();
        }

        return new ProfileResponse(
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                profile != null ? profile.getPhone() : null,
                profile != null ? profile.getAddress() : null,
                profile != null ? profile.getJobTitle() : null,
                profile != null ? profile.getBio() : null,
                photoUrl
        );
    }

    // ================= UPDATE PROFILE =================
    @PutMapping
    public String updateProfile(
            @RequestBody ProfileUpdateRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        UserProfile profile = userProfileRepository
                .findByUser(user)
                .orElse(new UserProfile());

        profile.setUser(user);
        profile.setPhone(request.getPhone());
        profile.setAddress(request.getAddress());
        profile.setJobTitle(request.getJobTitle());
        profile.setBio(request.getBio());

        userProfileRepository.save(profile);

        return "Profile Updated Successfully";
    }

    // ================= UPLOAD PHOTO =================
    @PostMapping("/upload-photo")
    public String uploadPhoto(
            @RequestParam("file") MultipartFile file,
            Authentication authentication
    ) throws Exception {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        UserProfile profile = userProfileRepository
                .findByUser(user)
                .orElse(new UserProfile());

        String uploadDir = "uploads/profile/";

        // safer filename
        String fileName =
                System.currentTimeMillis() +
                        "_" +
                        file.getOriginalFilename().replaceAll("\\s+", "_");

        Path path = Paths.get(uploadDir).resolve(fileName);

        Files.createDirectories(path.getParent());
        Files.write(path, file.getBytes());

        profile.setUser(user);
        profile.setPhoto(fileName);

        userProfileRepository.save(profile);

        return "Photo uploaded successfully";
    }

    // ================= CHANGE PASSWORD =================
    @PutMapping("/change-password")
    public ResponseEntity<?> changePassword(
            @Valid @RequestBody ChangePasswordRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        String result = userService.changePassword(
                email,
                request.getCurrentPassword(),
                request.getNewPassword(),
                request.getConfirmPassword()
        );

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "message", result
                )
        );


    }

    @DeleteMapping("/remove-photo")
    public ResponseEntity<?> removePhoto(Authentication authentication) throws Exception {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserProfile profile = userProfileRepository
                .findByUser(user)
                .orElse(null);

        if (profile != null && profile.getPhoto() != null) {

            // delete file from uploads folder
            Path filePath = Paths.get("uploads/profile/")
                    .resolve(profile.getPhoto());

            Files.deleteIfExists(filePath);

            profile.setPhoto(null);
            userProfileRepository.save(profile);
        }

        return ResponseEntity.ok("Photo removed successfully");
    }
}