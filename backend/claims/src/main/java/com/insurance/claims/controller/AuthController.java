package com.insurance.claims.controller;

import com.insurance.claims.model.User;
import com.insurance.claims.service.UserService;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/users")
public class AuthController {

    private final UserService service;

    public AuthController(UserService service) {
        this.service = service;
    }

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return service.register(user);
    }

    @PostMapping("/login")
    public User login(@RequestBody User user) {
        User found = service.login(user.getEmail(), user.getPassword());
        if (found == null) {
            throw new RuntimeException("Invalid credentials");
        }
        return found;
    }
}
