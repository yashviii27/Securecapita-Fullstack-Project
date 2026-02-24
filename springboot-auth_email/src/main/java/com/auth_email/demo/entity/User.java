package com.auth_email.demo.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // BASIC INFO
    private String firstName;
    private String lastName;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    // ROLE
    @Builder.Default
    @Column(nullable = false)
    private String role = "ROLE_USER";

    // ACCOUNT STATUS
    @Builder.Default
    @Column(nullable = false)
    private boolean enabled = true;

    @Builder.Default
    @Column(nullable = false)
    private boolean accountNonLocked = true;

    // EMAIL VERIFICATION
    @Builder.Default
    @Column(nullable = false)
    private boolean emailVerified = false;

    private String verificationCode;

    // PASSWORD RESET
    private String resetToken;
    private LocalDateTime resetTokenExpiry;

    // TWO FACTOR
    @Builder.Default
    @Column(name = "two_factor_enabled")
    private Boolean twoFactorEnabled = false;

    @Column(name = "two_factor_code")
    private String twoFactorCode;

    @Column(name = "two_factor_expiry")
    private LocalDateTime twoFactorExpiry;

    // SETTINGS
    @Builder.Default
    @Column(name = "show_activity_logs")
    private Boolean showActivityLogs = false;

    // CREATED TIME
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Enumerated(EnumType.STRING)
    private CustomerStatus status;

    @Enumerated(EnumType.STRING)
    private CustomerType type;
}