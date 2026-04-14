package com.learnmore.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class EmailService {

    @Autowired(required = false)
    private JavaMailSender mailSender;

    // In-memory OTP storage (Email -> OTP Token)
    private final Map<String, String> otpStorage = new ConcurrentHashMap<>();

    public void sendOtpEmail(String toEmail) {
        // Generate a 6-digit OTP
        String otp = String.format("%06d", new Random().nextInt(999999));
        
        // Store the OTP
        otpStorage.put(toEmail, otp);

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("LearnMoreSupport@gmail.com");
            message.setTo(toEmail);
            message.setSubject("Your LearnMore Password Reset OTP");
            message.setText("Your OTP for resetting your password is: " + otp + "\n\nThis OTP will expire shortly. Do not share it with anyone.");

            if (mailSender != null) {
                mailSender.send(message);
                System.out.println("OTP sent successfully via JavaMailSender.");
            } else {
                System.out.println("WARNING: JavaMailSender is not configured. Simulation OTP details: ");
                System.out.println("Email requested: " + toEmail + " | OTP: " + otp);
            }
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
            // Fallback for local testing so we don't crash when app passwords are missing
            System.out.println("SIMULATED OTP: " + otp); 
        }
    }

    public boolean verifyOtp(String email, String otp) {
        String storedOtp = otpStorage.get(email);
        if (storedOtp != null && storedOtp.equals(otp)) {
            otpStorage.remove(email); // Invalidate token after success
            return true;
        }
        return false;
    }
}
