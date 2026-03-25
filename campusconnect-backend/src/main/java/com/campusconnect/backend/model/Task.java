package com.campusconnect.backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tasks")
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String title;
    private String description;

    @ManyToOne
    @JoinColumn(name = "poster_id")
    private User poster;

    @ManyToOne
    @JoinColumn(name = "performer_id")
    private User performer;

    @Enumerated(EnumType.STRING)
    private TaskStatus status;

    private LocalDateTime createdAt = LocalDateTime.now();

    public Task() {}

    public Task(Integer id, String title, String description, User poster, User performer, TaskStatus status, LocalDateTime createdAt) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.poster = poster;
        this.performer = performer;
        this.status = status;
        this.createdAt = createdAt != null ? createdAt : LocalDateTime.now();
    }

    // Getters and Setters
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public User getPoster() { return poster; }
    public void setPoster(User poster) { this.poster = poster; }
    public User getPerformer() { return performer; }
    public void setPerformer(User performer) { this.performer = performer; }
    public TaskStatus getStatus() { return status; }
    public void setStatus(TaskStatus status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public enum TaskStatus {
        OPEN,
        COMPLETED,
        CANCELLED
    }

    // Minimal builder
    public static class TaskBuilder {
        private Integer id;
        private String title;
        private String description;
        private User poster;
        private User performer;
        private TaskStatus status;
        private LocalDateTime createdAt = LocalDateTime.now();

        public TaskBuilder id(Integer id) { this.id = id; return this; }
        public TaskBuilder title(String title) { this.title = title; return this; }
        public TaskBuilder description(String desc) { this.description = desc; return this; }
        public TaskBuilder poster(User poster) { this.poster = poster; return this; }
        public TaskBuilder performer(User performer) { this.performer = performer; return this; }
        public TaskBuilder status(TaskStatus status) { this.status = status; return this; }
        public TaskBuilder createdAt(LocalDateTime date) { this.createdAt = date; return this; }

        public Task build() {
            return new Task(id, title, description, poster, performer, status, createdAt);
        }
    }

    public static TaskBuilder builder() {
        return new TaskBuilder();
    }
}
