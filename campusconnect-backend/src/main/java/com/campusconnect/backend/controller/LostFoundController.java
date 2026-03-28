package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.LostFoundPostDTO;
import com.campusconnect.backend.service.LostFoundService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@RestController
@RequestMapping("/api/lostfound")
public class LostFoundController {

    private final LostFoundService lostFoundService;

    public LostFoundController(LostFoundService lostFoundService) {
        this.lostFoundService = lostFoundService;
    }

    @GetMapping("/posts")
    public ResponseEntity<List<LostFoundPostDTO>> getOpenPosts() {
        return ResponseEntity.ok(lostFoundService.getOpenPosts());
    }

    @PostMapping(value = "/posts", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<LostFoundPostDTO> createPost(
            @RequestParam("itemName") String itemName,
            @RequestParam("description") String description,
            @RequestParam("lostDate") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate lostDate,
            @RequestParam("lostTime") @DateTimeFormat(iso = DateTimeFormat.ISO.TIME) LocalTime lostTime,
            @RequestParam(value = "image", required = false) MultipartFile file) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(lostFoundService.createPost(email, itemName, description, lostDate, lostTime, file));
    }

    @PutMapping("/posts/{id}/resolve")
    public ResponseEntity<Void> resolvePost(@PathVariable("id") Integer id) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        lostFoundService.resolvePost(id, email);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/posts/{id}")
    public ResponseEntity<Void> deletePost(@PathVariable("id") Integer id) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        lostFoundService.deletePost(id, email);
        return ResponseEntity.ok().build();
    }
}
