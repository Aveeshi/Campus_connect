package com.campusconnect.backend.dto;

import java.util.Set;

public class AuthResponse {
    private String token;
    private String role;
    private String name;
    private Integer karmaPoints;
    private Set<String> ownedPerks;
    private String status;

    public AuthResponse() {}

    public AuthResponse(String token, String role, String name, Integer karmaPoints, Set<String> ownedPerks, String status) {
        this.token = token;
        this.role = role;
        this.name = name;
        this.karmaPoints = karmaPoints;
        this.ownedPerks = ownedPerks;
        this.status = status;
    }

    // Getters and Setters
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Integer getKarmaPoints() { return karmaPoints; }
    public void setKarmaPoints(Integer karmaPoints) { this.karmaPoints = karmaPoints; }
    public Set<String> getOwnedPerks() { return ownedPerks; }
    public void setOwnedPerks(Set<String> ownedPerks) { this.ownedPerks = ownedPerks; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public static class AuthResponseBuilder {
        private String token;
        private String role;
        private String name;
        private Integer karmaPoints;
        private Set<String> ownedPerks;
        private String status;

        public AuthResponseBuilder token(String token) { this.token = token; return this; }
        public AuthResponseBuilder role(String role) { this.role = role; return this; }
        public AuthResponseBuilder name(String name) { this.name = name; return this; }
        public AuthResponseBuilder karmaPoints(Integer kp) { this.karmaPoints = kp; return this; }
        public AuthResponseBuilder ownedPerks(Set<String> perks) { this.ownedPerks = perks; return this; }
        public AuthResponseBuilder status(String status) { this.status = status; return this; }

        public AuthResponse build() {
            return new AuthResponse(token, role, name, karmaPoints, ownedPerks, status);
        }
    }

    public static AuthResponseBuilder builder() {
        return new AuthResponseBuilder();
    }
}
