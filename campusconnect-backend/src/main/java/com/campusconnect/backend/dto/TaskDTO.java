package com.campusconnect.backend.dto;

import com.campusconnect.backend.model.Task;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class TaskDTO {
    private Integer id;
    private String title;
    private String description;
    private Double reward;
    private LocalDate deadline;
    private String posterName;
    private String posterEmail;
    private String performerName;
    private String performerEmail;
    private String status;
    private LocalDateTime createdAt;

    public TaskDTO() {}

    public TaskDTO(Integer id, String title, String description, Double reward, LocalDate deadline, String posterName, String posterEmail, String performerName, String performerEmail, String status, LocalDateTime createdAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.reward = reward;
        this.deadline = deadline;
        this.posterName = posterName;
        this.posterEmail = posterEmail;
        this.performerName = performerName;
        this.performerEmail = performerEmail;
        this.status = status;
        this.createdAt = createdAt;
    }

    // Getters and Setters
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Double getReward() { return reward; }
    public void setReward(Double reward) { this.reward = reward; }
    public LocalDate getDeadline() { return deadline; }
    public void setDeadline(LocalDate deadline) { this.deadline = deadline; }
    public String getPosterName() { return posterName; }
    public void setPosterName(String posterName) { this.posterName = posterName; }
    public String getPosterEmail() { return posterEmail; }
    public void setPosterEmail(String posterEmail) { this.posterEmail = posterEmail; }
    public String getPerformerName() { return performerName; }
    public void setPerformerName(String performerName) { this.performerName = performerName; }
    public String getPerformerEmail() { return performerEmail; }
    public void setPerformerEmail(String performerEmail) { this.performerEmail = performerEmail; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public static TaskDTO fromEntity(Task task) {
        return new TaskDTO(
            task.getId(),
            task.getTitle(),
            task.getDescription(),
            task.getReward(),
            task.getDeadline(),
            task.getPoster() != null ? task.getPoster().getName() : "Anonymous",
            task.getPoster() != null ? task.getPoster().getEmail() : null,
            task.getPerformer() != null ? task.getPerformer().getName() : null,
            task.getPerformer() != null ? task.getPerformer().getEmail() : null,
            task.getStatus().name(),
            task.getCreatedAt()
        );
    }
}
