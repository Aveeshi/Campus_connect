package com.campusconnect.backend.dto;

import com.campusconnect.backend.model.LiveProject;
import java.time.LocalDateTime;

public class LiveProjectDTO {
    private Integer id;
    private String title;
    private String description;
    private String tags;
    private String teamMembers;
    private String specializedLanguage;
    private Integer authorId;
    private String authorName;
    private String status;
    private LocalDateTime createdAt;

    public LiveProjectDTO() {}

    public LiveProjectDTO(LiveProject project) {
        this.id = project.getId();
        this.title = project.getTitle();
        this.description = project.getDescription();
        this.tags = project.getTags();
        this.teamMembers = project.getTeamMembers();
        this.specializedLanguage = project.getSpecializedLanguage();
        this.authorId = project.getAuthor().getId();
        this.authorName = project.getAuthor().getName();
        this.status = project.getStatus().name();
        this.createdAt = project.getCreatedAt();
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getTags() { return tags; }
    public void setTags(String tags) { this.tags = tags; }
    public String getTeamMembers() { return teamMembers; }
    public void setTeamMembers(String teamMembers) { this.teamMembers = teamMembers; }
    public String getSpecializedLanguage() { return specializedLanguage; }
    public void setSpecializedLanguage(String specializedLanguage) { this.specializedLanguage = specializedLanguage; }
    public Integer getAuthorId() { return authorId; }
    public void setAuthorId(Integer authorId) { this.authorId = authorId; }
    public String getAuthorName() { return authorName; }
    public void setAuthorName(String authorName) { this.authorName = authorName; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
