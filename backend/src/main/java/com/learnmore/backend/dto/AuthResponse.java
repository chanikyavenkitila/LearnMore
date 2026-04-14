package com.learnmore.backend.dto;

import com.learnmore.backend.model.Role;

public class AuthResponse {
    private String message;
    private Long userId;
    private String name;
    private Role role;
    private boolean success;
    private String token;

    public AuthResponse(String message, Long userId, String name, Role role, boolean success) {
        this.message = message;
        this.userId = userId;
        this.name = name;
        this.role = role;
        this.success = success;
    }

    public String getMessage() { return message; }
    public Long getUserId() { return userId; }
    public String getName() { return name; }
    public Role getRole() { return role; }
    public boolean isSuccess() { return success; }
    
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
}
