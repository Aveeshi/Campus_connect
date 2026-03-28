package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.ChatConversationDTO;
import com.campusconnect.backend.dto.MessageDTO;
import com.campusconnect.backend.dto.MessageRequestDTO;
import com.campusconnect.backend.service.ChatService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping("/send")
    public ResponseEntity<MessageDTO> sendMessage(@RequestBody MessageRequestDTO dto) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(chatService.sendMessage(email, dto));
    }

    @GetMapping("/history/{userId}")
    public ResponseEntity<List<MessageDTO>> getChatHistory(@PathVariable("userId") Integer userId) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(chatService.getChatHistory(email, userId));
    }

    @GetMapping("/room-history/{roomId}")
    public ResponseEntity<List<MessageDTO>> getRoomChatHistory(@PathVariable("roomId") Integer roomId) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(chatService.getRoomChatHistory(email, roomId));
    }

    @GetMapping("/conversations")
    public ResponseEntity<List<ChatConversationDTO>> getConversations() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(chatService.getConversations(email));
    }
}
