package com.campusconnect.backend.controller;

import com.campusconnect.backend.model.Notification;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.UserRepository;
import com.campusconnect.backend.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/user/me/notifications")
@PreAuthorize("isAuthenticated()")
public class NotificationController {
    
    private final NotificationService notificationService;
    private final UserRepository userRepository;

    public NotificationController(NotificationService notificationService, UserRepository userRepository) {
        this.notificationService = notificationService;
        this.userRepository = userRepository;
    }

    public static class NotificationDTO {
        public Integer id;
        public String message;
        public String type;
        public boolean isRead;
        public LocalDateTime createdAt;
        public NotificationDTO(Notification n) {
            this.id = n.getId();
            this.message = n.getMessage();
            this.type = n.getType().name();
            this.isRead = n.isRead();
            this.createdAt = n.getCreatedAt();
        }
    }

    @GetMapping
    public ResponseEntity<List<NotificationDTO>> getNotifications(Authentication auth) {
        User user = userRepository.findByEmail(auth.getName()).orElse(null);
        if (user == null) return ResponseEntity.notFound().build();
        
        List<NotificationDTO> dtos = notificationService.getUserNotifications(user.getId())
            .stream().map(NotificationDTO::new).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @PostMapping("/read")
    public ResponseEntity<Void> markAsRead(Authentication auth) {
        User user = userRepository.findByEmail(auth.getName()).orElse(null);
        if (user != null) {
            notificationService.markAllAsRead(user.getId());
        }
        return ResponseEntity.ok().build();
    }
}
