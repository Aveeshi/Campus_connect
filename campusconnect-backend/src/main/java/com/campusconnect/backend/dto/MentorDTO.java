package com.campusconnect.backend.dto;

import java.util.List;

public class MentorDTO {
    private Integer id;
    private Integer userId;
    private String name;
    private String profilePicPath;
    private String year;
    private String branch;
    private String bio;
    private Integer mentoredCount;
    private List<String> skills;

    public MentorDTO() {}

    public MentorDTO(Integer id, Integer userId, String name, String profilePicPath, String year, String branch, String bio, Integer mentoredCount, List<String> skills) {
        this.id = id;
        this.userId = userId;
        this.name = name;
        this.profilePicPath = profilePicPath;
        this.year = year;
        this.branch = branch;
        this.bio = bio;
        this.mentoredCount = mentoredCount;
        this.skills = skills;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public Integer getUserId() {
        return userId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getProfilePicPath() {
        return profilePicPath;
    }

    public void setProfilePicPath(String profilePicPath) {
        this.profilePicPath = profilePicPath;
    }

    public String getYear() {
        return year;
    }

    public void setYear(String year) {
        this.year = year;
    }

    public String getBranch() {
        return branch;
    }

    public void setBranch(String branch) {
        this.branch = branch;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public Integer getMentoredCount() {
        return mentoredCount;
    }

    public void setMentoredCount(Integer mentoredCount) {
        this.mentoredCount = mentoredCount;
    }

    public List<String> getSkills() {
        return skills;
    }

    public void setSkills(List<String> skills) {
        this.skills = skills;
    }
}
