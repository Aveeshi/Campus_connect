package com.campusconnect.backend.dto;

import com.campusconnect.backend.model.ProjectApplication;
import java.time.LocalDateTime;

public class ProjectApplicationDTO {
    private Integer id;
    private Integer projectId;
    private String projectTitle;
    private Integer applicantId;
    private String applicantName;
    private String workDescription;
    private String resumePath;
    private String status;
    private LocalDateTime createdAt;

    public ProjectApplicationDTO() {}

    public ProjectApplicationDTO(ProjectApplication app) {
        this.id = app.getId();
        this.projectId = app.getProject().getId();
        this.projectTitle = app.getProject().getTitle();
        this.applicantId = app.getApplicant().getId();
        this.applicantName = app.getApplicant().getName();
        this.workDescription = app.getWorkDescription();
        this.resumePath = app.getResumePath();
        this.status = app.getStatus().name();
        this.createdAt = app.getCreatedAt();
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public Integer getProjectId() { return projectId; }
    public void setProjectId(Integer projectId) { this.projectId = projectId; }
    public String getProjectTitle() { return projectTitle; }
    public void setProjectTitle(String projectTitle) { this.projectTitle = projectTitle; }
    public Integer getApplicantId() { return applicantId; }
    public void setApplicantId(Integer applicantId) { this.applicantId = applicantId; }
    public String getApplicantName() { return applicantName; }
    public void setApplicantName(String applicantName) { this.applicantName = applicantName; }
    public String getWorkDescription() { return workDescription; }
    public void setWorkDescription(String workDescription) { this.workDescription = workDescription; }
    public String getResumePath() { return resumePath; }
    public void setResumePath(String resumePath) { this.resumePath = resumePath; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
