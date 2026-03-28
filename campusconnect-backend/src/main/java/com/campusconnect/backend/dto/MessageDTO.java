package com.campusconnect.backend.dto;

import com.campusconnect.backend.model.Message;

import java.time.LocalDateTime;

public class MessageDTO {
    private Integer id;
    private Integer senderId;
    private String senderName;
    private Integer receiverId;
    private String receiverName;
    private String content;
    private Integer exchangePostId;
    private Integer roomId;
    private LocalDateTime createdAt;

    public MessageDTO(Message message) {
        this.id = message.getId();
        this.senderId = message.getSender() != null ? message.getSender().getId() : null;
        this.senderName = message.getSender() != null ? message.getSender().getName() : "System";
        this.receiverId = message.getReceiver() != null ? message.getReceiver().getId() : null;
        this.receiverName = message.getReceiver() != null ? message.getReceiver().getName() : null;
        this.roomId = message.getRoom() != null ? message.getRoom().getId() : null;
        this.content = message.getContent();
        this.exchangePostId = message.getExchangePostId();
        this.createdAt = message.getCreatedAt();
    }

    public Integer getId() { return id; }
    public Integer getSenderId() { return senderId; }
    public String getSenderName() { return senderName; }
    public Integer getReceiverId() { return receiverId; }
    public String getReceiverName() { return receiverName; }
    public String getContent() { return content; }
    public Integer getExchangePostId() { return exchangePostId; }
    public Integer getRoomId() { return roomId; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
