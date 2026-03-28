package com.campusconnect.backend.dto;

public class MessageRequestDTO {
    private Integer receiverId;
    private String content;
    private Integer exchangePostId;
    private Integer roomId;

    public MessageRequestDTO() {}

    public Integer getReceiverId() { return receiverId; }
    public void setReceiverId(Integer receiverId) { this.receiverId = receiverId; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public Integer getExchangePostId() { return exchangePostId; }
    public void setExchangePostId(Integer exchangePostId) { this.exchangePostId = exchangePostId; }
    public Integer getRoomId() { return roomId; }
    public void setRoomId(Integer roomId) { this.roomId = roomId; }
}
