package com.auth_email.demo.repository;

import com.auth_email.demo.entity.LoginActivity;
import com.auth_email.demo.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LoginActivityRepository extends JpaRepository<LoginActivity, Long> {

    List<LoginActivity> findByUserOrderByTimestampDesc(User user);
}
