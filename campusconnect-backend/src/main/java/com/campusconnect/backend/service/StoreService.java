package com.campusconnect.backend.service;

import com.campusconnect.backend.model.User;
import com.campusconnect.backend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;

@Service
public class StoreService {

    private final UserRepository userRepository;

    public StoreService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public Integer getKarmaPoints(String email) {
        return userRepository.findByEmail(email)
                .map(User::getKarmaPoints)
                .orElse(0);
    }

    public Set<String> getOwnedPerks(String email) {
        return userRepository.findByEmail(email)
                .map(User::getOwnedPerks)
                .orElse(Set.of());
    }

    @Transactional
    public void purchasePerk(String email, String perkId, Integer cost) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getOwnedPerks().contains(perkId)) {
            throw new RuntimeException("Perk already owned");
        }

        if (user.getKarmaPoints() < cost) {
            throw new RuntimeException("Insufficient Karma Points");
        }

        user.setKarmaPoints(user.getKarmaPoints() - cost);
        user.getOwnedPerks().add(perkId);
        userRepository.save(user);
    }
}
