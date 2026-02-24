package com.auth_email.demo.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AccountSettingsRequest {

    private boolean enabled;
    private boolean accountNonLocked;
}
