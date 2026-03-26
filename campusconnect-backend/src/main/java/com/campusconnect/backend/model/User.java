package com.campusconnect.backend.model;

import jakarta.persistence.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Table(name = "users")
public class User implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String name;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    @Column(unique = true, nullable = true)
    private String mobile;
    
    private String password;
    private String branch;
    private String year;
    
    private String collegeIdPath;
    private String aadharPath;
    private String profilePicPath;
    
    private String pendingEmail;
    private String pendingMobile;

    @Enumerated(EnumType.STRING)
    private com.campusconnect.backend.model.Role role;

    @Enumerated(EnumType.STRING)
    private com.campusconnect.backend.model.UserStatus status;

    private Integer karmaPoints = 500;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "user_perks", joinColumns = @JoinColumn(name = "user_id"))
    @Column(name = "perk_id")
    private Set<String> ownedPerks = new HashSet<>();

    private Integer warningCount = 0;

    public User() {}

    public User(Integer id, String name, String email, String mobile, String password, String branch, String year, String collegeIdPath, String aadharPath, String profilePicPath, String pendingEmail, String pendingMobile, Role role, UserStatus status, Integer karmaPoints, Set<String> ownedPerks, Integer warningCount) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.mobile = mobile;
        this.password = password;
        this.branch = branch;
        this.year = year;
        this.collegeIdPath = collegeIdPath;
        this.aadharPath = aadharPath;
        this.profilePicPath = profilePicPath;
        this.pendingEmail = pendingEmail;
        this.pendingMobile = pendingMobile;
        this.role = role;
        this.status = status;
        this.karmaPoints = karmaPoints != null ? karmaPoints : 500;
        this.ownedPerks = ownedPerks != null ? ownedPerks : new HashSet<>();
        this.warningCount = warningCount != null ? warningCount : 0;
    }

    // Getters and Setters
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getBranch() { return branch; }
    public void setBranch(String branch) { this.branch = branch; }
    public String getYear() { return year; }
    public void setYear(String year) { this.year = year; }
    public String getCollegeIdPath() { return collegeIdPath; }
    public void setCollegeIdPath(String collegeIdPath) { this.collegeIdPath = collegeIdPath; }
    public String getAadharPath() { return aadharPath; }
    public void setAadharPath(String aadharPath) { this.aadharPath = aadharPath; }
    public String getProfilePicPath() { return profilePicPath; }
    public void setProfilePicPath(String profilePicPath) { this.profilePicPath = profilePicPath; }
    public String getPendingEmail() { return pendingEmail; }
    public void setPendingEmail(String pendingEmail) { this.pendingEmail = pendingEmail; }
    public String getPendingMobile() { return pendingMobile; }
    public void setPendingMobile(String pendingMobile) { this.pendingMobile = pendingMobile; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    public UserStatus getStatus() { return status; }
    public void setStatus(UserStatus status) { this.status = status; }
    public Integer getKarmaPoints() { return karmaPoints; }
    public void setKarmaPoints(Integer karmaPoints) { this.karmaPoints = karmaPoints; }
    public Set<String> getOwnedPerks() { return ownedPerks; }
    public void setOwnedPerks(Set<String> ownedPerks) { this.ownedPerks = ownedPerks; }
    public Integer getWarningCount() { return warningCount; }
    public void setWarningCount(Integer warningCount) { this.warningCount = warningCount; }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
    }

    @Override
    public String getUsername() { return email; }
    @Override public boolean isAccountNonExpired() { return true; }
    @Override public boolean isAccountNonLocked() { return true; }
    @Override public boolean isCredentialsNonExpired() { return true; }
    @Override public boolean isEnabled() { return true; }

    // Minimal builder to support existing code
    public static class UserBuilder {
        private Integer id;
        private String name;
        private String email;
        private String mobile;
        private String password;
        private String branch;
        private String year;
        private String collegeIdPath;
        private String aadharPath;
        private String profilePicPath;
        private String pendingEmail;
        private String pendingMobile;
        private Role role;
        private UserStatus status;
        private Integer karmaPoints = 500;
        private Set<String> ownedPerks = new HashSet<>();
        private Integer warningCount = 0;

        public UserBuilder id(Integer id) { this.id = id; return this; }
        public UserBuilder name(String name) { this.name = name; return this; }
        public UserBuilder email(String email) { this.email = email; return this; }
        public UserBuilder mobile(String mobile) { this.mobile = mobile; return this; }
        public UserBuilder password(String password) { this.password = password; return this; }
        public UserBuilder branch(String branch) { this.branch = branch; return this; }
        public UserBuilder year(String year) { this.year = year; return this; }
        public UserBuilder collegeIdPath(String path) { this.collegeIdPath = path; return this; }
        public UserBuilder aadharPath(String path) { this.aadharPath = path; return this; }
        public UserBuilder profilePicPath(String path) { this.profilePicPath = path; return this; }
        public UserBuilder pendingEmail(String email) { this.pendingEmail = email; return this; }
        public UserBuilder pendingMobile(String mobile) { this.pendingMobile = mobile; return this; }
        public UserBuilder role(Role role) { this.role = role; return this; }
        public UserBuilder status(UserStatus status) { this.status = status; return this; }
        public UserBuilder karmaPoints(Integer kp) { this.karmaPoints = kp; return this; }
        public UserBuilder ownedPerks(Set<String> perks) { this.ownedPerks = perks; return this; }
        public UserBuilder warningCount(Integer count) { this.warningCount = count; return this; }

        public User build() {
            return new User(id, name, email, mobile, password, branch, year, collegeIdPath, aadharPath, profilePicPath, pendingEmail, pendingMobile, role, status, karmaPoints, ownedPerks, warningCount);
        }
    }

    public static UserBuilder builder() {
        return new UserBuilder();
    }
}
