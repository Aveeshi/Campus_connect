package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.ExchangePostDTO;
import com.campusconnect.backend.model.ExchangePost;
import com.campusconnect.backend.model.ExchangePostStatus;
import com.campusconnect.backend.model.Role;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.ExchangePostRepository;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ExchangeService {

    private final ExchangePostRepository exchangePostRepository;
    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    public ExchangeService(ExchangePostRepository exchangePostRepository, UserRepository userRepository, FileStorageService fileStorageService) {
        this.exchangePostRepository = exchangePostRepository;
        this.userRepository = userRepository;
        this.fileStorageService = fileStorageService;
    }

    public ExchangePostDTO createPost(String email, String itemName, String description, String wantedItem, MultipartFile file) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        
        ExchangePost post = new ExchangePost();
        post.setAuthor(author);
        post.setItemName(itemName);
        post.setDescription(description);
        post.setWantedItem(wantedItem);
        
        if (file != null && !file.isEmpty()) {
            String imagePath = fileStorageService.save(file);
            post.setImagePath(imagePath);
        }
        
        post = exchangePostRepository.save(post);
        return new ExchangePostDTO(post);
    }

    public List<ExchangePostDTO> getOpenPosts() {
        return exchangePostRepository.findByStatusOrderByCreatedAtDesc(ExchangePostStatus.OPEN)
                .stream()
                .map(ExchangePostDTO::new)
                .collect(Collectors.toList());
    }

    public ExchangePostDTO getPostById(Integer id) {
        ExchangePost post = exchangePostRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));
        return new ExchangePostDTO(post);
    }

    public void closePost(Integer id, String email) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        ExchangePost post = exchangePostRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));
        
        if (!post.getAuthor().getId().equals(author.getId())) {
            throw new RuntimeException("Unauthorized to close this post");
        }
        
        post.setStatus(ExchangePostStatus.CLOSED);
        exchangePostRepository.save(post);
    }

    public void deletePost(Integer id, String email) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        ExchangePost post = exchangePostRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));
        
        if (!post.getAuthor().getId().equals(author.getId()) && author.getRole() != Role.ADMIN) {
            throw new RuntimeException("Unauthorized to delete this post");
        }
        
        exchangePostRepository.delete(post);
    }
}
