package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.MentorDTO;
import com.campusconnect.backend.model.Mentor;
import com.campusconnect.backend.repository.MentorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/mentors")
public class MentorController {

    @Autowired
    private MentorRepository mentorRepository;

    @GetMapping
    public ResponseEntity<List<MentorDTO>> getAllMentors() {
        List<Mentor> mentors = mentorRepository.findAll();
        
        List<MentorDTO> mentorDTOs = mentors.stream().map(mentor -> new MentorDTO(
                mentor.getId(),
                mentor.getUser().getId(),
                mentor.getUser().getName(),
                mentor.getUser().getProfilePicPath(),
                mentor.getYear(),
                mentor.getBranch(),
                mentor.getBio(),
                mentor.getMentoredCount(),
                mentor.getSkills()
        )).collect(Collectors.toList());

        return ResponseEntity.ok(mentorDTOs);
    }
}
