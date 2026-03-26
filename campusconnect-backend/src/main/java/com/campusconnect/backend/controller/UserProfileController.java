package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.TaskDTO;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.UserRepository;
import com.campusconnect.backend.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/user")
@PreAuthorize("isAuthenticated()")
public class UserProfileController {

    private final UserRepository userRepository;
    private final AdminService adminService;

    public UserProfileController(UserRepository userRepository, AdminService adminService) {
        this.userRepository = userRepository;
        this.adminService = adminService;
    }

    @GetMapping("/me")
    public ResponseEntity<User> getCurrentUser(Authentication authentication) {
        if (authentication == null || authentication.getName() == null) {
            return ResponseEntity.status(401).build();
        }
        
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .map(user -> {
                    user.setPassword(null);
                    return ResponseEntity.ok(user);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/me/history")
    public ResponseEntity<List<TaskDTO>> getUserHistory(Authentication authentication) {
        if (authentication == null || authentication.getName() == null) {
            return ResponseEntity.status(401).build();
        }
        return userRepository.findByEmail(authentication.getName())
                .map(user -> ResponseEntity.ok(adminService.getUserHistory(user.getId())))
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/me")
    public ResponseEntity<?> updateProfile(
            Authentication authentication,
            @RequestParam("name") String name,
            @RequestParam("email") String email,
            @RequestParam(value = "mobile", required = false) String mobile,
            @RequestParam("branch") String branch,
            @RequestParam("year") String year,
            @RequestParam(value = "profilePic", required = false) MultipartFile profilePic
    ) {
        if (authentication == null || authentication.getName() == null) {
            return ResponseEntity.status(401).build();
        }
        
        String authEmail = authentication.getName();
        return userRepository.findByEmail(authEmail).map(user -> {
            user.setName(name);
            user.setBranch(branch);
            user.setYear(year);

            // Handle Sensitive Field Approvals
            if (!user.getEmail().equals(email)) {
                user.setPendingEmail(email);
            } else {
                user.setPendingEmail(null); // Clear if reverting to original
            }

            if (mobile != null) {
                if (user.getMobile() == null || !user.getMobile().equals(mobile)) {
                    user.setPendingMobile(mobile);
                } else {
                    user.setPendingMobile(null);
                }
            }

            if (profilePic != null && !profilePic.isEmpty()) {
                try {
                    String originalFilename = profilePic.getOriginalFilename();
                    String fileExtension = "";
                    if (originalFilename != null && originalFilename.contains(".")) {
                        fileExtension = originalFilename.substring(originalFilename.lastIndexOf("."));
                    }
                    String filename = UUID.randomUUID().toString() + fileExtension;
                    Path filePath = Paths.get("uploads", filename);
                    Files.createDirectories(filePath.getParent());
                    Files.write(filePath, profilePic.getBytes());
                    
                    String baseUrl = ServletUriComponentsBuilder.fromCurrentContextPath().build().toUriString();
                    user.setProfilePicPath(baseUrl + "/api/admin/files/" + filename);
                } catch (Exception e) {
                    return ResponseEntity.status(500).body("Failed to upload profile picture");
                }
            }
            
            userRepository.save(user);
            user.setPassword(null);
            return ResponseEntity.ok(user);
        }).orElse(ResponseEntity.notFound().build());
    }
}
