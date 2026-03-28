package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.ChatConversationDTO;
import com.campusconnect.backend.dto.MessageDTO;
import com.campusconnect.backend.dto.MessageRequestDTO;
import com.campusconnect.backend.model.ChatRoom;
import com.campusconnect.backend.model.Message;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.ChatRoomMemberRepository;
import com.campusconnect.backend.repository.ChatRoomRepository;
import com.campusconnect.backend.repository.MessageRepository;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ChatService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final ChatRoomRepository chatRoomRepository;
    private final ChatRoomMemberRepository chatRoomMemberRepository;

    public ChatService(MessageRepository messageRepository, UserRepository userRepository, ChatRoomRepository chatRoomRepository, ChatRoomMemberRepository chatRoomMemberRepository) {
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
        this.chatRoomRepository = chatRoomRepository;
        this.chatRoomMemberRepository = chatRoomMemberRepository;
    }

    public MessageDTO sendMessage(String email, MessageRequestDTO dto) {
        User sender = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("Sender not found"));
        
        Message message = new Message();
        message.setSender(sender);
        message.setContent(dto.getContent());
        message.setExchangePostId(dto.getExchangePostId());

        if (dto.getRoomId() != null) {
            ChatRoom room = chatRoomRepository.findById(dto.getRoomId())
                .orElseThrow(() -> new RuntimeException("Room not found"));
            message.setRoom(room);
        } else if (dto.getReceiverId() != null) {
            User receiver = userRepository.findById(dto.getReceiverId())
                .orElseThrow(() -> new RuntimeException("Receiver not found"));
            message.setReceiver(receiver);
        } else {
            throw new RuntimeException("Either receiverId or roomId must be provided");
        }

        message = messageRepository.save(message);
        return new MessageDTO(message);
    }

    public List<MessageDTO> getChatHistory(String email, Integer otherUserId) {
        User user1 = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        User user2 = userRepository.findById(otherUserId).orElseThrow(() -> new RuntimeException("Other user not found"));

        return messageRepository.findChatHistory(user1, user2)
                .stream()
                .map(MessageDTO::new)
                .collect(Collectors.toList());
    }

    public List<MessageDTO> getRoomChatHistory(String email, Integer roomId) {
        ChatRoom room = chatRoomRepository.findById(roomId).orElseThrow(() -> new RuntimeException("Room not found"));
        return messageRepository.findByRoomOrderByCreatedAtAsc(room)
                .stream()
                .map(MessageDTO::new)
                .collect(Collectors.toList());
    }

    public List<ChatConversationDTO> getConversations(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        
        List<ChatConversationDTO> conversations = new ArrayList<>();
        
        // Add 1-on-1 chats
        List<ChatConversationDTO> directChats = messageRepository.findChattedUsers(user)
                .stream()
                .map(ChatConversationDTO::new)
                .collect(Collectors.toList());
        conversations.addAll(directChats);
        
        // Add group chats
        List<ChatConversationDTO> groupChats = chatRoomMemberRepository.findByUserId(user.getId())
                .stream()
                .map(member -> new ChatConversationDTO(member.getRoom()))
                .collect(Collectors.toList());
        conversations.addAll(groupChats);
                
        return conversations;
    }
}
