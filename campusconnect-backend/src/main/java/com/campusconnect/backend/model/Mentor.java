package com.campusconnect.backend.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "mentors")
public class Mentor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private String year;
    private String branch;
    
    @Column(length = 500)
    private String bio;
    
    private Integer mentoredCount;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "mentor_skills", joinColumns = @JoinColumn(name = "mentor_id"))
    @Column(name = "skill")
    private List<String> skills;

    public Mentor() {}

    public Mentor(User user, String year, String branch, String bio, Integer mentoredCount, List<String> skills) {
        this.user = user;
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

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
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
