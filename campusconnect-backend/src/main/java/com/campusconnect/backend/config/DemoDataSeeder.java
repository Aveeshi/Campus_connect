package com.campusconnect.backend.config;

import com.campusconnect.backend.model.*;
import com.campusconnect.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.util.List;

@Component
public class DemoDataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private MarketPostRepository marketPostRepository;

    @Autowired
    private ExchangePostRepository exchangePostRepository;

    @Autowired
    private LostFoundPostRepository lostFoundPostRepository;

    @Autowired
    private LiveProjectRepository liveProjectRepository;

    @Override
    public void run(String... args) throws Exception {
        System.out.println("Checking if universal demo data needs to be seeded...");
        
        List<User> users = userRepository.findAll();
        if (!users.isEmpty()) {
            User demoAuthor = users.get(0);

            // Earn Tasks
            if (taskRepository.count() == 0) {
                Task t1 = new Task();
                t1.setTitle("Help me debug a React bug");
                t1.setDescription("I have a tricky state management issue in my React hooks. Willing to pay $15 for someone to sit with me for 30 minutes and figure it out.");
                t1.setReward(1200.0); // Approx 15 USD in INR
                t1.setStatus(Task.TaskStatus.OPEN);
                t1.setPoster(demoAuthor);
                taskRepository.save(t1);

                Task t2 = new Task();
                t2.setTitle("Deliver textbook to Library");
                t2.setDescription("Forgot my Calculus textbook in the dorm. Need someone to grab it and bring it to Library 3rd floor. Will cover coffee!");
                t2.setReward(150.0); // Cost of a coffee
                t2.setStatus(Task.TaskStatus.OPEN);
                t2.setPoster(demoAuthor);
                taskRepository.save(t2);
            }

            // Market Posts
            if (marketPostRepository.count() == 0) {
                MarketPost m1 = new MarketPost();
                m1.setItemName("Calculus 101 Book (7th Edition)");
                m1.setDescription("Lightly used Calculus textbook. Has some highlighting but perfectly readable. Retails for $120.");
                m1.setPrice(45.0);
                m1.setAuthor(demoAuthor);
                marketPostRepository.save(m1);
                
                MarketPost m2 = new MarketPost();
                m2.setItemName("Texas Instruments TI-84 Plus");
                m2.setDescription("Fully functional scientific calculator. Batteries included.");
                m2.setPrice(65.0);
                m2.setAuthor(demoAuthor);
                marketPostRepository.save(m2);
            }

            // Exchange Posts
            if (exchangePostRepository.count() == 0) {
                ExchangePost e1 = new ExchangePost();
                e1.setItemName("Physics Notes (1st Year)");
                e1.setWantedItem("Chemistry Notes (1st Year)");
                e1.setDescription("I have detailed handwritten notes for Physics strictly. Looking to swap for whoever has good Chemistry notes.");
                e1.setAuthor(demoAuthor);
                exchangePostRepository.save(e1);
            }

            // Lost & Found
            if (lostFoundPostRepository.count() == 0) {
                LostFoundPost lf1 = new LostFoundPost();
                lf1.setItemName("Lost: Blue Hydroflask");
                lf1.setDescription("Left my blue 32oz Hydroflask in the main cafeteria around 2 PM yesterday. Covered in tech stickers.");
                lf1.setStatus(LostFoundStatus.LOST);
                lf1.setAuthor(demoAuthor);
                lostFoundPostRepository.save(lf1);

                LostFoundPost lf2 = new LostFoundPost();
                lf2.setItemName("Found: AirPods Pro Set");
                lf2.setDescription("Found a pair of AirPods Pro on the desk in CS Lab 3. I gave them to the front desk administrator.");
                lf2.setStatus(LostFoundStatus.LOST); // Using LOST as default status for unresolved posts
                lf2.setAuthor(demoAuthor);
                lostFoundPostRepository.save(lf2);
            }

            // Collab (Live Projects)
            if (liveProjectRepository.count() == 0) {
                LiveProject p1 = new LiveProject();
                p1.setTitle("AI Study Planner");
                p1.setDescription("Looking to build a responsive study planner that uses OpenAI to schedule exams. I handle backend, need a strong React dev.");
                p1.setTags("React, OpenAI, Next.js");
                p1.setTeamMembers("1 Backend Dev");
                p1.setSpecializedLanguage("React / TypeScript");
                p1.setAuthor(demoAuthor);
                p1.setStatus(LiveProject.ProjectStatus.OPEN);
                liveProjectRepository.save(p1);
            }
            
            System.out.println("Universal Demo Data Seeded Successfully!");
        } else {
            System.out.println("No users found to author the demo data. Skipping seeding.");
        }
    }
}
