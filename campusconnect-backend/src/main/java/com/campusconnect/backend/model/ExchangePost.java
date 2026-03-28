package com.campusconnect.backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "exchange_posts")
public class ExchangePost {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "author_id", nullable = false)
    private User author;

    @Column(nullable = false)
    private String itemName;

    @Column(length = 1000)
    private String description;

    @Column(nullable = false)
    private String wantedItem;

    private String imagePath;

    @Enumerated(EnumType.STRING)
    private ExchangePostStatus status = ExchangePostStatus.OPEN;

    private LocalDateTime createdAt = LocalDateTime.now();

    public ExchangePost() {}

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public User getAuthor() { return author; }
    public void setAuthor(User author) { this.author = author; }
    public String getItemName() { return itemName; }
    public void setItemName(String itemName) { this.itemName = itemName; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getWantedItem() { return wantedItem; }
    public void setWantedItem(String wantedItem) { this.wantedItem = wantedItem; }
    public String getImagePath() { return imagePath; }
    public void setImagePath(String imagePath) { this.imagePath = imagePath; }
    public ExchangePostStatus getStatus() { return status; }
    public void setStatus(ExchangePostStatus status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
