package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.LostFoundPost;
import com.campusconnect.backend.model.LostFoundStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LostFoundPostRepository extends JpaRepository<LostFoundPost, Integer> {
    List<LostFoundPost> findByStatusOrderByCreatedAtDesc(LostFoundStatus status);
}
