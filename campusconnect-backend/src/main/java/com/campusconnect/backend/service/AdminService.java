package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.TaskDTO;
import com.campusconnect.backend.model.Task;
import com.campusconnect.backend.model.User;
// import com.campusconnect.backend.model.UserStatus;
import com.campusconnect.backend.repository.TaskRepository;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final TaskRepository taskRepository;
    private final NotificationService notificationService;

    public AdminService(UserRepository userRepository, TaskRepository taskRepository, NotificationService notificationService) {
        this.userRepository = userRepository;
        this.taskRepository = taskRepository;
        this.notificationService = notificationService;
    }

    public List<User> getUsersByStatus(com.campusconnect.backend.model.UserStatus status) {
        return userRepository.findAll().stream()
                .filter(u -> u.getStatus() == status && u.getRole() != com.campusconnect.backend.model.Role.ADMIN)
                .toList();
    }

    public List<User> getAllUsers() {
        return userRepository.findAll().stream()
                .filter(u -> u.getRole() != com.campusconnect.backend.model.Role.ADMIN)
                .toList();
    }

    @Transactional
    public void updateUserStatus(Integer id, com.campusconnect.backend.model.UserStatus status) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setStatus(status);
        userRepository.save(user);
        
        notificationService.createNotification(
            user, 
            "Your account status has been updated to " + status + ".", 
            com.campusconnect.backend.model.NotificationType.SYSTEM
        );
    }

    @Transactional
    public void deleteUser(Integer userId) {
        userRepository.deleteById(userId);
    }

    @Transactional
    public void warnUser(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setWarningCount(user.getWarningCount() + 1);
        userRepository.save(user);
    }

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    @Transactional
    public void deleteTask(Integer taskId) {
        taskRepository.deleteById(taskId);
    }

    public List<TaskDTO> getUserHistory(Integer userId) {
        List<Task> posted = taskRepository.findByPosterId(userId);
        List<Task> performed = taskRepository.findByPerformerId(userId);
        
        return java.util.stream.Stream.concat(posted.stream(), performed.stream())
                .distinct()
                .map(TaskDTO::fromEntity)
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .toList();
    }

    public User getUserById(Integer userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public List<User> getPendingProfileUpdates() {
        return userRepository.findByPendingEmailIsNotNullOrPendingMobileIsNotNull();
    }

    @Transactional
    public void approveProfileUpdate(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (user.getPendingEmail() != null) {
            user.setEmail(user.getPendingEmail());
            user.setPendingEmail(null);
        }
        if (user.getPendingMobile() != null) {
            user.setMobile(user.getPendingMobile());
            user.setPendingMobile(null);
        }
        userRepository.save(user);
        
        notificationService.createNotification(
            user, 
            "Your profile updates have been verified and approved by an Admin.", 
            com.campusconnect.backend.model.NotificationType.APPROVAL
        );
    }

    @Transactional
    public void rejectProfileUpdate(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setPendingEmail(null);
        user.setPendingMobile(null);
        userRepository.save(user);
        
        notificationService.createNotification(
            user, 
            "Your recent profile updates were rejected by an Admin. Please ensure your details are accurate.", 
            com.campusconnect.backend.model.NotificationType.APPROVAL
        );
    }
}
