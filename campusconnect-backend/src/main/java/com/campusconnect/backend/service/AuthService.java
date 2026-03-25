package com.campusconnect.backend.service;

import com.campusconnect.backend.dto.AuthRequest;
import com.campusconnect.backend.dto.AuthResponse;
import com.campusconnect.backend.dto.RegisterRequest;
import com.campusconnect.backend.model.Role;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.model.UserStatus;
import com.campusconnect.backend.repository.UserRepository;
import com.campusconnect.backend.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    private final FileStorageService fileStorageService;

    public AuthService(UserRepository repository, PasswordEncoder passwordEncoder, JwtService jwtService, AuthenticationManager authenticationManager, FileStorageService fileStorageService) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
        this.fileStorageService = fileStorageService;
    }

    public AuthResponse register(RegisterRequest request) {
        if (repository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        String collegeIdPath = fileStorageService.save(request.getCollegeId());
        String aadharPath = fileStorageService.save(request.getAadhar());

        var user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .mobile(request.getMobile())
                .password(passwordEncoder.encode(request.getPassword()))
                .branch(request.getBranch())
                .year(request.getYear())
                .role(Role.STUDENT)
                .status(UserStatus.PENDING) // By default, students need approval
                .collegeIdPath(collegeIdPath)
                .aadharPath(aadharPath)
                .karmaPoints(100)
                .warningCount(0)
                .build();
                
        repository.save(user);
        
        return AuthResponse.builder()
                .token(null)
                .name(user.getName())
                .role(user.getRole().name())
                .status(user.getStatus().name())
                .karmaPoints(user.getKarmaPoints())
                .ownedPerks(user.getOwnedPerks())
                .build();
    }

    public AuthResponse authenticate(AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        var user = repository.findByEmail(request.getEmail())
                .orElseThrow();
                
        // Allow PENDING users to get a token so they can see the preview page
        
        var jwtToken = jwtService.generateToken(user);
        return AuthResponse.builder()
                .token(jwtToken)
                .role(user.getRole().name())
                .status(user.getStatus().name())
                .name(user.getName())
                .karmaPoints(user.getKarmaPoints())
                .ownedPerks(user.getOwnedPerks())
                .build();
    }
}
