package com.ecommerce.backend.service;

import com.ecommerce.backend.entity.User;
import com.ecommerce.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Locale;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Value("${app.admin.email:}")
    private String adminEmail;

    public User register(User user) {
        if (user.getEmail() == null || user.getEmail().isBlank()) {
            throw new IllegalArgumentException("Email is required");
        }

        if (user.getPassword() == null || user.getPassword().isBlank()) {
            throw new IllegalArgumentException("Password is required");
        }

        String normalizedEmail = normalizeEmail(user.getEmail());

        if (userRepository.findByEmail(normalizedEmail).isPresent()) {
            throw new IllegalArgumentException("An account with this email already exists");
        }

        user.setEmail(normalizedEmail);
        user.setRole(resolveRole(normalizedEmail));
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    public User login(String email, String password) {
        User user = userRepository.findByEmail(normalizeEmail(email))
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password"));

        boolean passwordMatches = passwordEncoder.matches(password, user.getPassword())
                || user.getPassword().equals(password);

        if (!passwordMatches) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        if (user.getPassword().equals(password)) {
            user.setPassword(passwordEncoder.encode(password));
        }

        String resolvedRole = resolveRole(user.getEmail());
        if (user.getRole() == null || !user.getRole().equals(resolvedRole)) {
            user.setRole(resolvedRole);
        }

        return userRepository.save(user);
    }

    private String normalizeEmail(String email) {
        return email == null ? null : email.trim().toLowerCase(Locale.ROOT);
    }

    private String resolveRole(String email) {
        String normalizedAdminEmail = normalizeEmail(adminEmail);

        if (email != null
                && normalizedAdminEmail != null
                && !normalizedAdminEmail.isBlank()
                && email.equals(normalizedAdminEmail)) {
            return "ADMIN";
        }

        return "USER";
    }
}
