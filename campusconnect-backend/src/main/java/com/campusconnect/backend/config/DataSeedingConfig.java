package com.campusconnect.backend.config;

import com.campusconnect.backend.model.Role;
import com.campusconnect.backend.model.Task;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.model.UserStatus;
import com.campusconnect.backend.repository.TaskRepository;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;

@Configuration
public class DataSeedingConfig {

    @Bean
    CommandLineRunner seedData(UserRepository userRepository, TaskRepository taskRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByEmail("admin@campusconnect.com").isEmpty()) {
                User admin = User.builder()
                        .name("CampusConnect Admin")
                        .email("admin@campusconnect.com")
                        .password(passwordEncoder.encode("admin"))
                        .mobile("9999999999")
                        .branch("Administration")
                        .year("N/A")
                        .role(Role.ADMIN)
                        .status(UserStatus.APPROVED)
                        .karmaPoints(500)
                        .warningCount(0)
                        .build();
                userRepository.save(admin);
                System.out.println("Admin created: admin@campusconnect.com");
            }

            if (userRepository.findByEmail("aditi@example.com").isPresent()) {
                return;
            }

            // 1. Create Pending Student
            User pendingUser = User.builder()
                    .name("Aditi Sharma")
                    .email("aditi@example.com")
                    .password(passwordEncoder.encode("password"))
                    .mobile("9111111111")
                    .branch("Computer Science")
                    .year("3rd Year")
                    .role(Role.STUDENT)
                    .status(UserStatus.PENDING)
                    .karmaPoints(100)
                    .build();

            // 2. Create Approved Student
            User approvedUser = User.builder()
                    .name("Rahul Kumar")
                    .email("rahul@example.com")
                    .password(passwordEncoder.encode("password"))
                    .mobile("9222222222")
                    .branch("Mechanical Engineering")
                    .year("2nd Year")
                    .role(Role.STUDENT)
                    .status(UserStatus.APPROVED)
                    .karmaPoints(250)
                    .build();

            // 3. Create Rejected Student
            User rejectedUser = User.builder()
                    .name("Priyanka Singh")
                    .email("priyanka@example.com")
                    .password(passwordEncoder.encode("password"))
                    .mobile("9333333333")
                    .branch("Electrical Engineering")
                    .year("4th Year")
                    .role(Role.STUDENT)
                    .status(UserStatus.REJECTED)
                    .karmaPoints(50)
                    .build();

            userRepository.saveAll(List.of(pendingUser, approvedUser, rejectedUser));

            // 4. Create Tasks for Approved User
            Task task1 = Task.builder()
                    .title("Deliver Coffee to Library")
                    .description("I'm stuck in the library and need a large cappuccino.")
                    .poster(approvedUser)
                    .status(Task.TaskStatus.OPEN)
                    .build();

            Task task2 = Task.builder()
                    .title("Notes for Physics 101")
                    .description("Looking for comprehensive notes for the mid-term.")
                    .poster(pendingUser)
                    .performer(approvedUser)
                    .status(Task.TaskStatus.COMPLETED)
                    .build();

            taskRepository.saveAll(List.of(task1, task2));
            
            System.out.println("Data seeding complete: Aditi (PENDING), Rahul (APPROVED), Priyanka (REJECTED)");
        };
    }
}
