package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.LiveProjectDTO;
import com.campusconnect.backend.dto.ProjectApplicationDTO;
import com.campusconnect.backend.model.*;
import com.campusconnect.backend.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class LiveProjectService {

    private final LiveProjectRepository projectRepository;
    private final ProjectApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final ChatRoomRepository chatRoomRepository;
    private final ChatRoomMemberRepository chatRoomMemberRepository;
    private final FileStorageService fileStorageService;

    public LiveProjectService(LiveProjectRepository projectRepository, 
                              ProjectApplicationRepository applicationRepository,
                              UserRepository userRepository,
                              ChatRoomRepository chatRoomRepository,
                              ChatRoomMemberRepository chatRoomMemberRepository,
                              FileStorageService fileStorageService) {
        this.projectRepository = projectRepository;
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.chatRoomRepository = chatRoomRepository;
        this.chatRoomMemberRepository = chatRoomMemberRepository;
        this.fileStorageService = fileStorageService;
    }

    public List<LiveProjectDTO> getOpenProjects() {
        return projectRepository.findByStatus(LiveProject.ProjectStatus.OPEN)
                .stream().map(LiveProjectDTO::new).collect(Collectors.toList());
    }

    @Transactional
    public LiveProjectDTO createProject(String email, LiveProjectDTO dto) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        
        LiveProject project = new LiveProject();
        project.setTitle(dto.getTitle());
        project.setDescription(dto.getDescription());
        project.setTags(dto.getTags());
        project.setTeamMembers(dto.getTeamMembers());
        project.setSpecializedLanguage(dto.getSpecializedLanguage());
        project.setAuthor(author);
        project.setStatus(LiveProject.ProjectStatus.OPEN);
        
        project = projectRepository.save(project);
        
        // Setup initial Chat Room for the project
        ChatRoom room = new ChatRoom("Team: " + project.getTitle(), project.getId());
        room = chatRoomRepository.save(room);
        
        // Add author to room
        ChatRoomMember member = new ChatRoomMember(room, author);
        chatRoomMemberRepository.save(member);
        
        return new LiveProjectDTO(project);
    }

    @Transactional
    public ProjectApplicationDTO applyToProject(String email, Integer projectId, String workDescription, MultipartFile resumeFile) {
        User applicant = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        LiveProject project = projectRepository.findById(projectId).orElseThrow(() -> new RuntimeException("Project not found"));
        
        if (project.getAuthor().getId().equals(applicant.getId())) {
            throw new RuntimeException("You cannot apply to your own project");
        }
        
        if (applicationRepository.existsByProjectIdAndApplicantId(projectId, applicant.getId())) {
            throw new RuntimeException("You have already applied to this project");
        }
        
        String resumePath = null;
        if (resumeFile != null && !resumeFile.isEmpty()) {
            resumePath = fileStorageService.save(resumeFile);
        }
        
        ProjectApplication app = new ProjectApplication();
        app.setProject(project);
        app.setApplicant(applicant);
        app.setWorkDescription(workDescription);
        app.setResumePath(resumePath);
        app.setStatus(ProjectApplication.ApplicationStatus.PENDING);
        
        return new ProjectApplicationDTO(applicationRepository.save(app));
    }

    public List<ProjectApplicationDTO> getMyProjectsApplications(String email) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return applicationRepository.findByProjectAuthorId(author.getId())
                .stream()
                .filter(app -> app.getStatus() == ProjectApplication.ApplicationStatus.PENDING)
                .map(ProjectApplicationDTO::new)
                .collect(Collectors.toList());
    }

    @Transactional
    public void acceptApplication(String email, Integer applicationId) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        ProjectApplication app = applicationRepository.findById(applicationId).orElseThrow(() -> new RuntimeException("Application not found"));
        
        if (!app.getProject().getAuthor().getId().equals(author.getId())) {
            throw new RuntimeException("Only project author can accept applications");
        }
        
        app.setStatus(ProjectApplication.ApplicationStatus.ACCEPTED);
        applicationRepository.save(app);
        
        // Add applicant to the project's ChatRoom
        ChatRoom room = chatRoomRepository.findByProjectId(app.getProject().getId())
                .orElseThrow(() -> new RuntimeException("Chat room for project not found"));
                
        if (!chatRoomMemberRepository.existsByRoomIdAndUserId(room.getId(), app.getApplicant().getId())) {
            ChatRoomMember newMember = new ChatRoomMember(room, app.getApplicant());
            chatRoomMemberRepository.save(newMember);
        }
    }

    @Transactional
    public void rejectApplication(String email, Integer applicationId) {
        User author = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        ProjectApplication app = applicationRepository.findById(applicationId).orElseThrow(() -> new RuntimeException("Application not found"));
        
        if (!app.getProject().getAuthor().getId().equals(author.getId())) {
            throw new RuntimeException("Only project author can reject applications");
        }
        
        app.setStatus(ProjectApplication.ApplicationStatus.REJECTED);
        applicationRepository.save(app);
    }
}
