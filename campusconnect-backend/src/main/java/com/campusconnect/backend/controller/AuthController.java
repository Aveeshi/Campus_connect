package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.AuthRequest;
import com.campusconnect.backend.dto.RegisterRequest;
import com.campusconnect.backend.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
public class AuthController {

    private final AuthService service;

    public AuthController(AuthService service) {
        this.service = service;
    }

    @PostMapping(value = "/signup", consumes = {"multipart/form-data"})
    public ResponseEntity<?> register(@ModelAttribute RegisterRequest request) {
        try {
            return ResponseEntity.ok(service.register(request));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticate(@RequestBody AuthRequest request) {
        try {
            return ResponseEntity.ok(service.authenticate(request));
        } catch (Exception e) {
            if ("ACCOUNT_PENDING_APPROVAL".equals(e.getMessage())) {
                return ResponseEntity.status(403).body("Your account is currently pending Admin approval. Please try again later.");
            }
            return ResponseEntity.status(401).body("Invalid credentials");
        }
    }
}
