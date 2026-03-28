package com.campusconnect.backend.controller;

import com.campusconnect.backend.dto.LiveProjectDTO;
import com.campusconnect.backend.dto.ProjectApplicationDTO;
import com.campusconnect.backend.service.LiveProjectService;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class LiveProjectController {

    private final LiveProjectService liveProjectService;

    public LiveProjectController(LiveProjectService liveProjectService) {
        this.liveProjectService = liveProjectService;
    }

    @GetMapping
    public ResponseEntity<List<LiveProjectDTO>> getOpenProjects() {
        return ResponseEntity.ok(liveProjectService.getOpenProjects());
    }

    @PostMapping
    public ResponseEntity<LiveProjectDTO> createProject(@RequestBody LiveProjectDTO dto) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(liveProjectService.createProject(email, dto));
    }

    @PostMapping(value = "/{id}/apply", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ProjectApplicationDTO> applyToProject(
            @PathVariable("id") Integer id,
            @RequestParam("workDescription") String workDescription,
            @RequestParam(value = "resume", required = false) MultipartFile resume) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(liveProjectService.applyToProject(email, id, workDescription, resume));
    }

    @GetMapping("/applications")
    public ResponseEntity<List<ProjectApplicationDTO>> getMyProjectsApplications() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(liveProjectService.getMyProjectsApplications(email));
    }

    @PostMapping("/applications/{id}/accept")
    public ResponseEntity<Void> acceptApplication(@PathVariable("id") Integer id) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        liveProjectService.acceptApplication(email, id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/applications/{id}/reject")
    public ResponseEntity<Void> rejectApplication(@PathVariable("id") Integer id) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        liveProjectService.rejectApplication(email, id);
        return ResponseEntity.ok().build();
    }
}
