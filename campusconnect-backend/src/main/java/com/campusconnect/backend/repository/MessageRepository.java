package com.campusconnect.backend.repository;

import com.campusconnect.backend.model.Message;
import com.campusconnect.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Integer> {
    
    @Query("SELECT m FROM Message m WHERE (m.sender = :user1 AND m.receiver = :user2) OR (m.sender = :user2 AND m.receiver = :user1) ORDER BY m.createdAt ASC")
    List<Message> findChatHistory(@Param("user1") User user1, @Param("user2") User user2);

    @Query("SELECT DISTINCT m.sender FROM Message m WHERE m.receiver = :user " +
           "UNION " +
           "SELECT DISTINCT m.receiver FROM Message m WHERE m.sender = :user")
    List<User> findChattedUsers(@Param("user") User user);

    List<Message> findByRoomOrderByCreatedAtAsc(com.campusconnect.backend.model.ChatRoom room);
}
