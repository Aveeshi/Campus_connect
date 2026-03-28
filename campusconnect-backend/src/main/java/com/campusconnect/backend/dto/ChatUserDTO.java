package com.campusconnect.backend.dto;

import com.campusconnect.backend.model.User;

public class ChatUserDTO {
    private Integer id;
    private String name;
    private String profilePicPath;

    public ChatUserDTO(User user) {
        this.id = user.getId();
        this.name = user.getName();
        this.profilePicPath = user.getProfilePicPath();
    }

    public Integer getId() { return id; }
    public String getName() { return name; }
    public String getProfilePicPath() { return profilePicPath; }
}
