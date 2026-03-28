package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.MarketPostDTO;
import com.campusconnect.backend.service.MarketService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/market")
public class MarketController {

    private final MarketService marketService;

    public MarketController(MarketService marketService) {
        this.marketService = marketService;
    }

    @GetMapping("/posts")
    public ResponseEntity<List<MarketPostDTO>> getOpenPosts() {
        return ResponseEntity.ok(marketService.getOpenPosts());
    }

    @PostMapping(value = "/posts", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<MarketPostDTO> createPost(
            @RequestParam("itemName") String itemName,
            @RequestParam("description") String description,
            @RequestParam("price") Double price,
            @RequestParam(value = "image", required = false) MultipartFile file) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(marketService.createPost(email, itemName, description, price, file));
    }

    @PutMapping("/posts/{id}/sell")
    public ResponseEntity<Void> markAsSold(@PathVariable("id") Integer id) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        marketService.markAsSold(id, email);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/posts/{id}")
    public ResponseEntity<Void> deletePost(@PathVariable("id") Integer id) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        marketService.deletePost(id, email);
        return ResponseEntity.ok().build();
    }
}
