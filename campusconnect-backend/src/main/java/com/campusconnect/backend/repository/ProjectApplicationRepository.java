package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.ProjectApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectApplicationRepository extends JpaRepository<ProjectApplication, Integer> {
    List<ProjectApplication> findByProjectId(Integer projectId);
    List<ProjectApplication> findByProjectAuthorId(Integer authorId);
    boolean existsByProjectIdAndApplicantId(Integer projectId, Integer applicantId);
}
