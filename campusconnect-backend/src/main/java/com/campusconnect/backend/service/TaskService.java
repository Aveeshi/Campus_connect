package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.TaskDTO;
import com.campusconnect.backend.model.Role;
import com.campusconnect.backend.model.Task;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.TaskRepository;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Stream;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    public TaskService(TaskRepository taskRepository, UserRepository userRepository) {
        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public TaskDTO createTask(String email, TaskDTO dto) {
        User poster = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (dto.getReward() == null || dto.getReward() < 10) {
            throw new RuntimeException("Task reward must be at least 10 Rupees");
        }

        Task task = Task.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .reward(dto.getReward())
                .deadline(dto.getDeadline())
                .poster(poster)
                .status(Task.TaskStatus.OPEN)
                .createdAt(LocalDateTime.now())
                .build();
        
        return TaskDTO.fromEntity(taskRepository.save(task));
    }

    public List<TaskDTO> getOpenTasks() {
        return taskRepository.findAll().stream()
                .filter(t -> t.getStatus() == Task.TaskStatus.OPEN && t.getPerformer() == null)
                .map(TaskDTO::fromEntity)
                .toList();
    }

    @Transactional
    public TaskDTO claimTask(String email, Integer taskId) {
        User performer = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));
        
        if (task.getPerformer() != null) {
            throw new RuntimeException("Task already claimed");
        }
        
        if (task.getPoster().getId().equals(performer.getId())) {
            throw new RuntimeException("You cannot claim your own task");
        }
        
        task.setPerformer(performer);
        return TaskDTO.fromEntity(taskRepository.save(task));
    }

    public List<TaskDTO> getUserHistory(Integer userId) {
        List<Task> posted = taskRepository.findByPosterId(userId);
        List<Task> performed = taskRepository.findByPerformerId(userId);
        
        return Stream.concat(posted.stream(), performed.stream())
                .distinct()
                .map(TaskDTO::fromEntity)
                .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
                .toList();
    }

    @Transactional
    public void deleteTask(Integer taskId, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found"));
                
        if (!task.getPoster().getId().equals(user.getId()) && user.getRole() != Role.ADMIN) {
            throw new RuntimeException("Unauthorized to delete this task");
        }
        
        taskRepository.delete(task);
    }
}
