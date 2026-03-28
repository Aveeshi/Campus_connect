package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.MarketPost;
import com.campusconnect.backend.model.MarketPostStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MarketPostRepository extends JpaRepository<MarketPost, Integer> {
    List<MarketPost> findByStatusOrderByCreatedAtDesc(MarketPostStatus status);
}
