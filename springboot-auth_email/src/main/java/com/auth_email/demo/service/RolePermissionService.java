package com.auth_email.demo.service;

import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class RolePermissionService {

    public List<String> getAllRoles() {
        return List.of(
                "ROLE_USER",
                "ROLE_MANAGER",
                "ROLE_ADMIN",
                "ROLE_SYSADMIN"
        );
    }

    public List<String> getPermissionsByRole(String role) {

        switch (role) {

            case "ROLE_USER":
                return List.of("READ:USER", "READ:CUSTOMER");

            case "ROLE_MANAGER":
                return List.of("READ:USER", "READ:CUSTOMER", "UPDATE:USER");

            case "ROLE_ADMIN":
                return List.of(
                        "READ:USER",
                        "READ:CUSTOMER",
                        "CREATE:USER",
                        "CREATE:CUSTOMER",
                        "UPDATE:USER",
                        "UPDATE:CUSTOMER"
                );

            case "ROLE_SYSADMIN":
                return List.of("ALL:ACCESS");

            default:
                return Collections.emptyList();
        }
    }
}
