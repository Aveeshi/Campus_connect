package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.TaskDTO;
import com.campusconnect.backend.model.Task;
import com.campusconnect.backend.model.User;
// import com.campusconnect.backend.model.UserStatus;
import com.campusconnect.backend.service.AdminService;
import com.campusconnect.backend.service.FileStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;

import java.nio.file.Path;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;
    private final FileStorageService fileStorageService;

    public AdminController(AdminService adminService, FileStorageService fileStorageService) {
        this.adminService = adminService;
        this.fileStorageService = fileStorageService;
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getUsers(@RequestParam(name = "status", required = false) com.campusconnect.backend.model.UserStatus status) {
        if (status != null) {
            return ResponseEntity.ok(adminService.getUsersByStatus(status));
        }
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @PostMapping("/users/{id}/status")
    public ResponseEntity<Void> updateUserStatus(@PathVariable(name = "id") Integer id, @RequestParam(name = "status") com.campusconnect.backend.model.UserStatus status) {
        adminService.updateUserStatus(id, status);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/users/{id}/warn")
    public ResponseEntity<Void> warnUser(@PathVariable(name = "id") Integer id) {
        adminService.warnUser(id);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable(name = "id") Integer id) {
        adminService.deleteUser(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/tasks")
    public ResponseEntity<List<Task>> getAllTasks() {
        return ResponseEntity.ok(adminService.getAllTasks());
    }

    @DeleteMapping("/tasks/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable(name = "id") Integer id) {
        adminService.deleteTask(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/users/{id}/history")
    public ResponseEntity<List<TaskDTO>> getUserHistory(@PathVariable(name = "id") Integer id) {
        return ResponseEntity.ok(adminService.getUserHistory(id));
    }

    @GetMapping("/users/{id}")
    public ResponseEntity<User> getUserById(@PathVariable(name = "id") Integer id) {
        return ResponseEntity.ok(adminService.getUserById(id));
    }

    @GetMapping("/files/{filename}")
    @PreAuthorize("permitAll()")
    public ResponseEntity<Resource> getFile(@PathVariable(name = "filename") String filename) {
        try {
            Path file = fileStorageService.load(filename);
            Resource resource = new UrlResource(file.toUri());

            if (resource.exists() || resource.isReadable()) {
                String contentType = "application/octet-stream";
                if (filename.toLowerCase().endsWith(".jpg") || filename.toLowerCase().endsWith(".jpeg")) contentType = "image/jpeg";
                else if (filename.toLowerCase().endsWith(".png")) contentType = "image/png";
                else if (filename.toLowerCase().endsWith(".pdf")) contentType = "application/pdf";

                return ResponseEntity.ok()
                        .contentType(MediaType.parseMediaType(contentType))
                        .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + resource.getFilename() + "\"")
                        .body(resource);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/profile-updates")
    public ResponseEntity<List<User>> getPendingProfileUpdates() {
        return ResponseEntity.ok(adminService.getPendingProfileUpdates());
    }

    @PostMapping("/profile-updates/{id}/approve")
    public ResponseEntity<Void> approveProfileUpdate(@PathVariable(name = "id") Integer id) {
        adminService.approveProfileUpdate(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/profile-updates/{id}/reject")
    public ResponseEntity<Void> rejectProfileUpdate(@PathVariable(name = "id") Integer id) {
        adminService.rejectProfileUpdate(id);
        return ResponseEntity.ok().build();
    }
}
