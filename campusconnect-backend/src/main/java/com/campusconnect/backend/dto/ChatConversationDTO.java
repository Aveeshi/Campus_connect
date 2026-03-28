package com.campusconnect.backend.dto;

import com.campusconnect.backend.model.User;
import com.campusconnect.backend.model.ChatRoom;

public class ChatConversationDTO {
    private Integer id;
    private String name;
    private String profilePicPath;
    private boolean isGroup;

    public ChatConversationDTO(User user) {
        this.id = user.getId();
        this.name = user.getName();
        this.profilePicPath = user.getProfilePicPath();
        this.isGroup = false;
    }

    public ChatConversationDTO(ChatRoom room) {
        this.id = room.getId();
        this.name = room.getName();
        this.isGroup = true;
    }

    public Integer getId() { return id; }
    public String getName() { return name; }
    public String getProfilePicPath() { return profilePicPath; }
    public boolean getIsGroup() { return isGroup; }
}
