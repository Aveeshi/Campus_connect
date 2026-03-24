package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.AuthResponse;
import com.campusconnect.backend.dto.PurchaseRequest;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.UserRepository;
import com.campusconnect.backend.service.StoreService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/store")
@RequiredArgsConstructor
public class StoreController {

    private final StoreService storeService;
    private final UserRepository userRepository;

    @GetMapping("/status")
    public ResponseEntity<AuthResponse> getStoreStatus() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return ResponseEntity.ok(AuthResponse.builder()
                .name(user.getName())
                .karmaPoints(user.getKarmaPoints())
                .ownedPerks(user.getOwnedPerks())
                .role(user.getRole().name())
                .build());
    }

    @PostMapping("/purchase")
    public ResponseEntity<String> purchasePerk(@RequestBody PurchaseRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        storeService.purchasePerk(email, request.getPerkId(), request.getCost());
        return ResponseEntity.ok("Purchase successful");
    }
}
