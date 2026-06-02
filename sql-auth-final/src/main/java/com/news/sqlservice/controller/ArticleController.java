package com.news.sqlservice.controller;

import com.news.sqlservice.entity.Article;
import com.news.sqlservice.service.ArticleService;
import com.news.sqlservice.service.JWTService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/articles")
@CrossOrigin("*")
public class ArticleController {

    private final ArticleService articleService;
    private final JWTService jwtService;

    public ArticleController(ArticleService articleService, JWTService jwtService) {
        this.articleService = articleService;
        this.jwtService = jwtService;
    }

    private Map<String, String> validateAndGetRole(String token) {
        try {
            if (token != null && token.startsWith("Bearer ")) {
                token = token.substring(7);
            }
            return jwtService.validateJWT(token);
        } catch (Exception e) {
            return null;
        }
    }

    @GetMapping
    public ResponseEntity<?> getArticles() {
        return ResponseEntity.ok(articleService.getArticles());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getArticleById(@PathVariable Long id) {
        return ResponseEntity.ok(articleService.getArticleById(id));
    }

    @PostMapping
    public ResponseEntity<?> createArticle(@RequestHeader("Authorization") String token, @RequestBody Article article) {
        Map<String, String> userData = validateAndGetRole(token);
        if (userData == null || !"ADMIN".equals(userData.get("role"))) {
            Map<String, String> err = new HashMap<>();
            err.put("message", "Unauthorized. Only ADMIN can create articles.");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(err);
        }
        return ResponseEntity.ok(articleService.createArticle(article));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateArticle(@RequestHeader("Authorization") String token, @PathVariable Long id, @RequestBody Article article) {
        Map<String, String> userData = validateAndGetRole(token);
        if (userData == null || !"ADMIN".equals(userData.get("role"))) {
            Map<String, String> err = new HashMap<>();
            err.put("message", "Unauthorized. Only ADMIN can update articles.");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(err);
        }
        return ResponseEntity.ok(articleService.updateArticle(id, article));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteArticle(@RequestHeader("Authorization") String token, @PathVariable Long id) {
        Map<String, String> userData = validateAndGetRole(token);
        if (userData == null || !"ADMIN".equals(userData.get("role"))) {
            Map<String, String> err = new HashMap<>();
            err.put("message", "Unauthorized. Only ADMIN can delete articles.");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(err);
        }
        return ResponseEntity.ok(articleService.deleteArticle(id));
    }
}
