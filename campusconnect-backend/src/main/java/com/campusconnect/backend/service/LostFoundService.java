package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.LostFoundPostDTO;
import com.campusconnect.backend.model.LostFoundPost;
import com.campusconnect.backend.model.LostFoundStatus;
import com.campusconnect.backend.model.Role;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.LostFoundPostRepository;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class LostFoundService {

    private final LostFoundPostRepository lostFoundPostRepository;
    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    public LostFoundService(LostFoundPostRepository lostFoundPostRepository, UserRepository userRepository, FileStorageService fileStorageService) {
        this.lostFoundPostRepository = lostFoundPostRepository;
        this.userRepository = userRepository;
        this.fileStorageService = fileStorageService;
    }

    public LostFoundPostDTO createPost(String email, String itemName, String description, LocalDate lostDate, LocalTime lostTime, MultipartFile file) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        
        LostFoundPost post = new LostFoundPost();
        post.setAuthor(author);
        post.setItemName(itemName);
        post.setDescription(description);
        post.setLostDate(lostDate);
        post.setLostTime(lostTime);
        
        if (file != null && !file.isEmpty()) {
            String imagePath = fileStorageService.save(file);
            post.setImagePath(imagePath);
        }
        
        post = lostFoundPostRepository.save(post);
        return new LostFoundPostDTO(post);
    }

    public List<LostFoundPostDTO> getOpenPosts() {
        return lostFoundPostRepository.findByStatusOrderByCreatedAtDesc(LostFoundStatus.LOST)
                .stream()
                .map(LostFoundPostDTO::new)
                .collect(Collectors.toList());
    }

    public LostFoundPostDTO getPostById(Integer id) {
        LostFoundPost post = lostFoundPostRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));
        return new LostFoundPostDTO(post);
    }

    public void resolvePost(Integer id, String email) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        LostFoundPost post = lostFoundPostRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));
        
        if (!post.getAuthor().getId().equals(author.getId())) {
            throw new RuntimeException("Unauthorized to resolve this post");
        }
        
        post.setStatus(LostFoundStatus.RESOLVED);
        lostFoundPostRepository.save(post);
    }

    public void deletePost(Integer id, String email) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        LostFoundPost post = lostFoundPostRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));
        
        if (!post.getAuthor().getId().equals(author.getId()) && author.getRole() != Role.ADMIN) {
            throw new RuntimeException("Unauthorized to delete this post");
        }
        
        lostFoundPostRepository.delete(post);
    }
}
