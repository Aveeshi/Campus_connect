package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.ExchangePostDTO;
import com.campusconnect.backend.service.ExchangeService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/exchange")
public class ExchangeController {

    private final ExchangeService exchangeService;

    public ExchangeController(ExchangeService exchangeService) {
        this.exchangeService = exchangeService;
    }

    @GetMapping("/posts")
    public ResponseEntity<List<ExchangePostDTO>> getOpenPosts() {
        return ResponseEntity.ok(exchangeService.getOpenPosts());
    }

    @PostMapping(value = "/posts", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ExchangePostDTO> createPost(
            @RequestParam("itemName") String itemName,
            @RequestParam("description") String description,
            @RequestParam("wantedItem") String wantedItem,
            @RequestParam(value = "image", required = false) MultipartFile file) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(exchangeService.createPost(email, itemName, description, wantedItem, file));
    }

    @PutMapping("/posts/{id}/close")
    public ResponseEntity<Void> closePost(@PathVariable("id") Integer id) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        exchangeService.closePost(id, email);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/posts/{id}")
    public ResponseEntity<Void> deletePost(@PathVariable("id") Integer id) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        exchangeService.deletePost(id, email);
        return ResponseEntity.ok().build();
    }
}
