package com.auth_email.demo.config;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;

import java.nio.charset.StandardCharsets;
import java.util.Date;

public class JwtUtil {

    // ✅ FIXED SECRET KEY (CONSTANT)
    private static final String SECRET =
            "mySuperSecureSecretKey12345678901234567890";

    private static final SecretKey SECRET_KEY =
            Keys.hmacShaKeyFor(
                    SECRET.getBytes(StandardCharsets.UTF_8)
            );

    // 24 hours
    private static final long EXPIRATION_TIME =
            1000 * 60 * 60 * 24;

    // ========================
    // GENERATE TOKEN
    // ========================
    public static String generateToken(String email) {

        return Jwts.builder()

                .setSubject(email)

                .setIssuedAt(new Date())

                .setExpiration(
                        new Date(
                                System.currentTimeMillis()
                                        + EXPIRATION_TIME
                        )
                )

                .signWith(SECRET_KEY, SignatureAlgorithm.HS256)

                .compact();
    }

    // ========================
    // EXTRACT EMAIL
    // ========================
    public static String extractEmail(String token) {

        Claims claims =
                Jwts.parserBuilder()
                        .setSigningKey(SECRET_KEY)
                        .build()
                        .parseClaimsJws(token)
                        .getBody();

        return claims.getSubject();
    }

    // ========================
    // VALIDATE TOKEN
    // ========================
    public static boolean validateToken(String token) {

        try {

            Jwts.parserBuilder()
                    .setSigningKey(SECRET_KEY)
                    .build()
                    .parseClaimsJws(token);

            return true;

        } catch (Exception e) {

            return false;

        }
    }
}
