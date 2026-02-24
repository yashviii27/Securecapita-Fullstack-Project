package com.auth_email.demo.controller;

import com.auth_email.demo.entity.User;
import com.auth_email.demo.repository.UserRepository;
import com.auth_email.demo.service.RolePermissionService;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/authorization")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthorizationController {

    private final UserRepository userRepository;
    private final RolePermissionService roleService;

    public AuthorizationController(
            UserRepository userRepository,
            RolePermissionService roleService
    ) {
        this.userRepository = userRepository;
        this.roleService = roleService;
    }

    @GetMapping
    public Map<String, Object> getAuthorization(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String role = user.getRole();

        return Map.of(
                "currentRole", role,
                "roles", roleService.getAllRoles(),
                "permissions", roleService.getPermissionsByRole(role)
        );
    }

    @PutMapping
    public Map<String, Object> updateRole(
            @RequestBody Map<String, String> request,
            Authentication authentication
    ) {

        String email = authentication.getName();
        String newRole = request.get("role");

        if (newRole == null || newRole.isBlank()) {
            throw new RuntimeException("Role cannot be empty");
        }

        if (!roleService.getAllRoles().contains(newRole)) {
            throw new RuntimeException("Invalid role");
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setRole(newRole);
        userRepository.save(user);

        List<String> updatedPermissions =
                roleService.getPermissionsByRole(newRole);

        return Map.of(
                "message", "Role updated successfully",
                "currentRole", newRole,
                "permissions", updatedPermissions
        );
    }
}
