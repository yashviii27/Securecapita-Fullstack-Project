package com.auth_email.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    // ========================================
    // GENERIC EMAIL METHOD (BASE METHOD)
    // ========================================

    public void sendEmail(String to, String subject, String body) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(to);
        message.setSubject(subject);
        message.setText(body);

        mailSender.send(message);

        System.out.println("Email sent to: " + to);
    }


    // ========================================
    // SEND OTP EMAIL (FOR EMAIL VERIFICATION)
    // ========================================

    public void sendOtp(String toEmail, String otp) {

        String link =
                "http://localhost:4200/verifyotp?email=" + toEmail + "&otp=" + otp;

        String subject = "Verify Your Email";

        String body =
                "Your OTP is: " + otp +
                        "\n\nClick link to verify your email:\n" +
                        link +
                        "\n\nThis OTP will expire soon.";

        sendEmail(toEmail, subject, body);
    }


    // ========================================
    // SEND RESET PASSWORD EMAIL
    // ========================================

    public void sendResetPasswordEmail(String toEmail, String resetToken) {

        String link =
                "http://localhost:4200/reset-password?token=" + resetToken;

        String subject = "Reset Your Password";

        String body =
                "Click the link below to reset your password:\n\n" +
                        link +
                        "\n\nThis link will expire in 10 minutes." +
                        "\n\nIf you did not request this, ignore this email.";

        sendEmail(toEmail, subject, body);
    }

}
