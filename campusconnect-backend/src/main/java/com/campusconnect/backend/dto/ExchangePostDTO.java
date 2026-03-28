package com.campusconnect.backend.dto;

import com.campusconnect.backend.model.ExchangePost;

import java.time.LocalDateTime;

public class ExchangePostDTO {
    private Integer id;
    private Integer authorId;
    private String authorName;
    private String authorProfilePicPath;
    private String itemName;
    private String description;
    private String wantedItem;
    private String imagePath;
    private String status;
    private LocalDateTime createdAt;

    public ExchangePostDTO(ExchangePost post) {
        this.id = post.getId();
        this.authorId = post.getAuthor().getId();
        this.authorName = post.getAuthor().getName();
        this.authorProfilePicPath = post.getAuthor().getProfilePicPath();
        this.itemName = post.getItemName();
        this.description = post.getDescription();
        this.wantedItem = post.getWantedItem();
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
    public String getWantedItem() { return wantedItem; }
    public String getImagePath() { return imagePath; }
    public String getStatus() { return status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
