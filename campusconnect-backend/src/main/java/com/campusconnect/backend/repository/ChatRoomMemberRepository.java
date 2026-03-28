package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.ChatRoomMember;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatRoomMemberRepository extends JpaRepository<ChatRoomMember, Integer> {
    List<ChatRoomMember> findByUserId(Integer userId);
    List<ChatRoomMember> findByRoomId(Integer roomId);
    boolean existsByRoomIdAndUserId(Integer roomId, Integer userId);
}
