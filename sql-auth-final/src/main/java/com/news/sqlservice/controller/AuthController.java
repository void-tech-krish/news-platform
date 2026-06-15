package com.news.sqlservice.controller;

import com.news.sqlservice.entity.User;
import com.news.sqlservice.service.JWTService;
import com.news.sqlservice.service.UserService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")

public class AuthController {

    private final UserService service;
    private final JWTService jwtService;

    public AuthController(
            UserService service,
            JWTService jwtService
    ) {
        this.service = service;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public Object register(@RequestBody User user) {
        return service.register(user);
    }

    @PostMapping("/login")
    public Object login(@RequestBody User user) {
        return service.login(user);
    }

    @GetMapping("/users")
    public Object getUsers() {
        return service.getUsers();
    }

    @PostMapping("/validate")
    public Object validateToken(
            @RequestHeader("Authorization")
            String token
    ) throws Exception {

        token = token.replace("Bearer ", "");

        return jwtService.validateJWT(token);
    }

    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public Object deleteUser(@PathVariable Long id) {
        return service.deleteUser(id);
    }
}
