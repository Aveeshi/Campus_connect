package com.campusconnect.backend.config;

import com.campusconnect.backend.model.Mentor;
import com.campusconnect.backend.model.Role;
import com.campusconnect.backend.model.User;
import com.campusconnect.backend.model.UserStatus;
import com.campusconnect.backend.repository.MentorRepository;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class MentorDataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MentorRepository mentorRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (mentorRepository.count() == 0) {
            System.out.println("Seeding dummy mentors...");

            // Mentor 1
            User u1 = User.builder()
                    .name("Alex Johnson")
                    .email("alex.mentor@example.com")
                    .password(passwordEncoder.encode("password"))
                    .role(Role.STUDENT)
                    .status(UserStatus.APPROVED)
                    .profilePicPath("https://ui-avatars.com/api/?name=Alex+Johnson&background=eff6ff&color=3b82f6&size=128")
                    .build();
            userRepository.save(u1);
            mentorRepository.save(new Mentor(u1, "4th Year", "Computer Science", 
                    "Passionate about full-stack development and helping juniors crack their first tech internship.", 
                    24, Arrays.asList("React", "Node.js", "System Design")));

            // Mentor 2
            User u2 = User.builder()
                    .name("Sarah Chen")
                    .email("sarah.mentor@example.com")
                    .password(passwordEncoder.encode("password"))
                    .role(Role.STUDENT)
                    .status(UserStatus.APPROVED)
                    .profilePicPath("https://ui-avatars.com/api/?name=Sarah+Chen&background=fdf4ff&color=d946ef&size=128")
                    .build();
            userRepository.save(u2);
            mentorRepository.save(new Mentor(u2, "Alumni (2025)", "Information Technology", 
                    "Currently an SDE at a top tech firm. I love discussing advanced algorithms and career growth.", 
                    18, Arrays.asList("Machine Learning", "Python", "Data Science")));

            // Mentor 3
            User u3 = User.builder()
                    .name("Michael Rodriguez")
                    .email("michael.mentor@example.com")
                    .password(passwordEncoder.encode("password"))
                    .role(Role.STUDENT)
                    .status(UserStatus.APPROVED)
                    .profilePicPath("https://ui-avatars.com/api/?name=Michael+Rodriguez&background=f0fdf4&color=16a34a&size=128")
                    .build();
            userRepository.save(u3);
            mentorRepository.save(new Mentor(u3, "4th Year", "Electronics", 
                    "Hardware enthusiast. Let's talk about microcontrollers and building real-world IoT projects.", 
                    12, Arrays.asList("Embedded Systems", "C++", "IoT")));

            // Mentor 4
            User u4 = User.builder()
                    .name("Priya Patel")
                    .email("priya.mentor@example.com")
                    .password(passwordEncoder.encode("password"))
                    .role(Role.STUDENT)
                    .status(UserStatus.APPROVED)
                    .profilePicPath("https://ui-avatars.com/api/?name=Priya+Patel&background=fffbeb&color=d97706&size=128")
                    .build();
            userRepository.save(u4);
            mentorRepository.save(new Mentor(u4, "Alumni (2024)", "Computer Science", 
                    "Cloud architecture specialist. Here to guide you through scalable enterprise tech.", 
                    35, Arrays.asList("Java", "Spring Boot", "AWS")));

            System.out.println("Mentors seeded successfully!");
        }
    }
}
