package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.MarketPostDTO;
import com.campusconnect.backend.model.MarketPost;
import com.campusconnect.backend.model.MarketPostStatus;
import com.campusconnect.backend.model.Role;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.MarketPostRepository;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MarketService {

    private final MarketPostRepository marketPostRepository;
    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    public MarketService(MarketPostRepository marketPostRepository, UserRepository userRepository, FileStorageService fileStorageService) {
        this.marketPostRepository = marketPostRepository;
        this.userRepository = userRepository;
        this.fileStorageService = fileStorageService;
    }

    public MarketPostDTO createPost(String email, String itemName, String description, Double price, MultipartFile file) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        
        MarketPost post = new MarketPost();
        post.setAuthor(author);
        post.setItemName(itemName);
        post.setDescription(description);
        post.setPrice(price);
        
        if (file != null && !file.isEmpty()) {
            String imagePath = fileStorageService.save(file);
            post.setImagePath(imagePath);
        }
        
        post = marketPostRepository.save(post);
        return new MarketPostDTO(post);
    }

    public List<MarketPostDTO> getOpenPosts() {
        return marketPostRepository.findByStatusOrderByCreatedAtDesc(MarketPostStatus.OPEN)
                .stream()
                .map(MarketPostDTO::new)
                .collect(Collectors.toList());
    }

    public MarketPostDTO getPostById(Integer id) {
        MarketPost post = marketPostRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));
        return new MarketPostDTO(post);
    }

    public void markAsSold(Integer id, String email) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        MarketPost post = marketPostRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));
        
        if (!post.getAuthor().getId().equals(author.getId())) {
            throw new RuntimeException("Unauthorized to mark this post as sold");
        }
        
        post.setStatus(MarketPostStatus.SOLD);
        marketPostRepository.save(post);
    }

    public void deletePost(Integer id, String email) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        MarketPost post = marketPostRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));
        
        if (!post.getAuthor().getId().equals(author.getId()) && author.getRole() != Role.ADMIN) {
            throw new RuntimeException("Unauthorized to delete this post");
        }
        
        marketPostRepository.delete(post);
    }
}
