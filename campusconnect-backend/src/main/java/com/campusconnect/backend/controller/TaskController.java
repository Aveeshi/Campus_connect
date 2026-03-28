package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.TaskDTO;
import com.campusconnect.backend.service.TaskService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @PostMapping
    public ResponseEntity<TaskDTO> createTask(@RequestBody TaskDTO dto) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(taskService.createTask(email, dto));
    }

    @GetMapping("/open")
    public ResponseEntity<List<TaskDTO>> getOpenTasks() {
        // This endpoint will be accessible to PENDING users too via SecurityConfig
        return ResponseEntity.ok(taskService.getOpenTasks());
    }

    @PostMapping("/{id}/claim")
    public ResponseEntity<TaskDTO> claimTask(@PathVariable(name = "id") Integer id) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(taskService.claimTask(email, id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable(name = "id") Integer id) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        taskService.deleteTask(id, email);
        return ResponseEntity.ok().build();
    }
}
