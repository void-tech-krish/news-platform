package com.news.sqlservice.service;

import com.news.sqlservice.entity.User;
import com.news.sqlservice.repository.UserRepository;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository repository;
    private final JWTService jwtService;

    public UserService(
            UserRepository repository,
            JWTService jwtService
    ) {
        this.repository = repository;
        this.jwtService = jwtService;
    }

    public Object register(User user) {

        if(repository.existsByEmail(user.getEmail())) {

            Map<String, String> response = new HashMap<>();

            response.put("message", "Email already exists");

            return response;
        }

        return repository.save(user);
    }

    public Object login(User loginUser) {

        Optional<User> user =
                repository.findByEmail(loginUser.getEmail());

        Map<String, String> response =
                new HashMap<>();

        if(user.isPresent() &&
                user.get().getPassword()
                        .equals(loginUser.getPassword())) {

            String token =
                    jwtService.generateJWT(
                            user.get().getUsername(),
                            user.get().getRole()
                    );

            response.put("message", "Login Successful");
            response.put("token", token);
            response.put("role", user.get().getRole());

            return response;
        }

        response.put("message", "Invalid Email or Password");

        return response;
    }

    public Object getUsers() {
        return repository.findAll();
    }

    public Object deleteUser(Long id) {
        Map<String, String> response = new HashMap<>();
        if(repository.existsById(id)) {
            repository.deleteById(id);
            response.put("message", "User deleted successfully");
        } else {
            response.put("message", "User not found");
        }
        return response;
    }
}
