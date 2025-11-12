package com.insurance.claims.service;

import com.insurance.claims.model.User;
import com.insurance.claims.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository repo;

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    public User register(User user) {
        if (repo.findByEmail(user.getEmail()) != null) {
            throw new RuntimeException("Email already exists");
        }

        String hashedPassword = BCrypt.hashpw(user.getPassword(), BCrypt.gensalt());
        user.setPassword(hashedPassword);

        return repo.save(user);
    }

    public User login(String email, String password) {
        User existing = repo.findByEmail(email);
        if (existing == null) return null;

        if (BCrypt.checkpw(password, existing.getPassword())) {
            return existing;
        }

        return null;
    }
}
