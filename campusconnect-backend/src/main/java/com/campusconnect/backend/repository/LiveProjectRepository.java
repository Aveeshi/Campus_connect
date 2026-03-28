package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.LiveProject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LiveProjectRepository extends JpaRepository<LiveProject, Integer> {
    List<LiveProject> findByAuthorId(Integer authorId);
    List<LiveProject> findByStatus(LiveProject.ProjectStatus status);
}
