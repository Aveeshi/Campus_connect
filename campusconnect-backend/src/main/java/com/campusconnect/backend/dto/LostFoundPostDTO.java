package com.campusconnect.backend.dto;

import com.campusconnect.backend.model.LostFoundPost;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

public class LostFoundPostDTO {
    private Integer id;
    private Integer authorId;
    private String authorName;
    private String authorProfilePicPath;
    private String itemName;
    private String description;
    private LocalDate lostDate;
    private LocalTime lostTime;
    private String imagePath;
    private String status;
    private LocalDateTime createdAt;

    public LostFoundPostDTO(LostFoundPost post) {
        this.id = post.getId();
        this.authorId = post.getAuthor().getId();
        this.authorName = post.getAuthor().getName();
        this.authorProfilePicPath = post.getAuthor().getProfilePicPath();
        this.itemName = post.getItemName();
        this.description = post.getDescription();
        this.lostDate = post.getLostDate();
        this.lostTime = post.getLostTime();
        this.imagePath = post.getImagePath();
        this.status = post.getStatus().name();
        this.createdAt = post.getCreatedAt();
    }

    public Integer getId() { return id; }
    public Integer getAuthorId() { return authorId; }
    public String getAuthorName() { return authorName; }
    public String getAuthorProfilePicPath() { return authorProfilePicPath; }
    public String getItemName() { return itemName; }
    public String getDescription() { return description; }
    public LocalDate getLostDate() { return lostDate; }
    public LocalTime getLostTime() { return lostTime; }
    public String getImagePath() { return imagePath; }
    public String getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
