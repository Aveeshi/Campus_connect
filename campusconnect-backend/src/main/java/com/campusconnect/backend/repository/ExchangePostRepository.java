package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.ExchangePost;
import com.campusconnect.backend.model.ExchangePostStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExchangePostRepository extends JpaRepository<ExchangePost, Integer> {
    List<ExchangePost> findByStatusOrderByCreatedAtDesc(ExchangePostStatus status);
}
