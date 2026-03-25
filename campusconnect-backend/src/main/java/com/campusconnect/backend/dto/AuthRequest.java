package com.campusconnect.backend.dto;

public class AuthRequest {
    private String email;
    private String password;
    private String role;

    public AuthRequest() {}

    public AuthRequest(String email, String password, String role) {
        this.email = email;
        this.password = password;
        this.role = role;
    }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public static class AuthRequestBuilder {
        private String email;
        private String password;
        private String role;

        public AuthRequestBuilder email(String email) { this.email = email; return this; }
        public AuthRequestBuilder password(String password) { this.password = password; return this; }
        public AuthRequestBuilder role(String role) { this.role = role; return this; }

        public AuthRequest build() {
            return new AuthRequest(email, password, role);
        }
    }

    public static AuthRequestBuilder builder() {
        return new AuthRequestBuilder();
    }
}
