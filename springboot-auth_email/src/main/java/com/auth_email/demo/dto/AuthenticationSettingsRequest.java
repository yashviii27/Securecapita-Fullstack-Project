package com.auth_email.demo.dto;

import lombok.Data;

@Data
public class AuthenticationSettingsRequest {

    private boolean twoFactorEnabled;
    private boolean showActivityLogs;
}
