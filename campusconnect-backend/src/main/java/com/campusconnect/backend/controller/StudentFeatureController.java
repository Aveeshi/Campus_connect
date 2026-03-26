package com.campusconnect.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/features")
@PreAuthorize("hasAnyRole('STUDENT', 'ADMIN')")
public class StudentFeatureController {

    @GetMapping("/earn")
    public ResponseEntity<?> getEarnFeatures() {
        return ResponseEntity.ok(Map.of("status", "success", "message", "Earn feature endpoints active. Detailed implementation pending."));
    }

    @GetMapping("/exchange")
    public ResponseEntity<?> getExchangeFeatures() {
        return ResponseEntity.ok(Map.of("status", "success", "message", "Exchange feature endpoints active. Detailed implementation pending."));
    }

    @GetMapping("/mentor")
    public ResponseEntity<?> getMentorFeatures() {
        return ResponseEntity.ok(Map.of("status", "success", "message", "Mentor Collab endpoints active. Detailed implementation pending."));
    }

    @GetMapping("/market")
    public ResponseEntity<?> getMarketFeatures() {
        return ResponseEntity.ok(Map.of("status", "success", "message", "Second Hand Market endpoints active. Detailed implementation pending."));
    }

    @GetMapping("/lostfound")
    public ResponseEntity<?> getLostFoundFeatures() {
        return ResponseEntity.ok(Map.of("status", "success", "message", "Lost & Found endpoints active. Detailed implementation pending."));
    }
}
