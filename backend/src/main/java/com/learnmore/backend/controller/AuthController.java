package com.learnmore.backend.controller;

import com.learnmore.backend.dto.AuthResponse;
import com.learnmore.backend.dto.LoginRequest;
import com.learnmore.backend.dto.RegisterRequest;
import com.learnmore.backend.model.Role;
import com.learnmore.backend.model.User;
import com.learnmore.backend.repository.UserRepository;
import com.learnmore.backend.config.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*") // Allows the frontend to connect from any port
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private com.learnmore.backend.service.EmailService emailService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()) != null) {
            return ResponseEntity.badRequest().body(new AuthResponse("Email already in use", null, null, null, false));
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword()); // In production, hash this using BCrypt!

        try {
            user.setRole(Role.valueOf(request.getRole().toUpperCase()));
        } catch (Exception e) {
            user.setRole(Role.STUDENT); // Default
        }

        User savedUser = userRepository.save(user);
        return ResponseEntity.ok(new AuthResponse("Registration successful", savedUser.getId(), savedUser.getName(), savedUser.getRole(), true));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail());

        if (user == null || !user.getPassword().equals(request.getPassword())) {
            return ResponseEntity.status(401).body(new AuthResponse("Invalid credentials", null, null, null, false));
        }

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());

        AuthResponse response = new AuthResponse("Login successful", user.getId(), user.getName(), user.getRole(), true);
        response.setToken(token); // Assuming AuthResponse has setToken, else we will modify it
        return ResponseEntity.ok(response);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody com.learnmore.backend.dto.ForgotPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail());
        if (user == null) {
            return ResponseEntity.badRequest().body("We could not find an account with that email.");
        }
        emailService.sendOtpEmail(user.getEmail());
        return ResponseEntity.ok("OTP sent securely to your email.");
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody com.learnmore.backend.dto.ResetPasswordRequest request) {
        boolean isValid = emailService.verifyOtp(request.getEmail(), request.getOtp());
        if (!isValid) {
            return ResponseEntity.badRequest().body("Invalid or expired OTP.");
        }

        User user = userRepository.findByEmail(request.getEmail());
        user.setPassword(request.getNewPassword()); // Remember to hash this in production
        userRepository.save(user);

        return ResponseEntity.ok("Password successfully rotated.");
    }
}
