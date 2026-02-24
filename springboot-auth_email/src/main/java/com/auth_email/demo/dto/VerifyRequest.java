package com.auth_email.demo.dto;

public class VerifyRequest {

    private String email;
    private String otp;

    // Default constructor
    public VerifyRequest() {}

    // Getter and Setter
    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getOtp() {
        return otp;
    }

    public void setOtp(String otp) {
        this.otp = otp;
    }
}
