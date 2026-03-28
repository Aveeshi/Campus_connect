package com.campusconnect.backend.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Entity
@Table(name = "lost_found_posts")
public class LostFoundPost {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "author_id", nullable = false)
    private User author;

    @Column(nullable = false)
    private String itemName;

    @Column(length = 2000)
    private String description;

    private LocalDate lostDate;
    private LocalTime lostTime;

    private String imagePath;

    @Enumerated(EnumType.STRING)
    private LostFoundStatus status = LostFoundStatus.LOST;

    private LocalDateTime createdAt = LocalDateTime.now();

    public LostFoundPost() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public User getAuthor() { return author; }
    public void setAuthor(User author) { this.author = author; }
    public String getItemName() { return itemName; }
    public void setItemName(String itemName) { this.itemName = itemName; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public LocalDate getLostDate() { return lostDate; }
    public void setLostDate(LocalDate lostDate) { this.lostDate = lostDate; }
    public LocalTime getLostTime() { return lostTime; }
    public void setLostTime(LocalTime lostTime) { this.lostTime = lostTime; }
    public String getImagePath() { return imagePath; }
    public void setImagePath(String imagePath) { this.imagePath = imagePath; }
    public LostFoundStatus getStatus() { return status; }
    public void setStatus(LostFoundStatus status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
