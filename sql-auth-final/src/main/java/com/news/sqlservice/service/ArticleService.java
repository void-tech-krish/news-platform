package com.news.sqlservice.service;

import com.news.sqlservice.entity.Article;
import com.news.sqlservice.repository.ArticleRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class ArticleService {

    private final ArticleRepository repository;

    public ArticleService(ArticleRepository repository) {
        this.repository = repository;
    }

    public Object getArticles() {
        return repository.findAll();
    }

    public Object getArticleById(Long id) {
        Optional<Article> article = repository.findById(id);
        if (article.isPresent()) {
            return article.get();
        }
        Map<String, String> response = new HashMap<>();
        response.put("message", "Article not found");
        return response;
    }

    public Object createArticle(Article article) {
        return repository.save(article);
    }

    public Object updateArticle(Long id, Article articleDetails) {
        Optional<Article> optionalArticle = repository.findById(id);
        if (optionalArticle.isPresent()) {
            Article article = optionalArticle.get();
            article.setTitle(articleDetails.getTitle());
            article.setContent(articleDetails.getContent());
            article.setCategory(articleDetails.getCategory());
            article.setAuthor(articleDetails.getAuthor());
            article.setImageUrl(articleDetails.getImageUrl());
            return repository.save(article);
        }
        Map<String, String> response = new HashMap<>();
        response.put("message", "Article not found");
        return response;
    }

    public Object deleteArticle(Long id) {
        Optional<Article> optionalArticle = repository.findById(id);
        Map<String, String> response = new HashMap<>();
        if (optionalArticle.isPresent()) {
            repository.delete(optionalArticle.get());
            response.put("message", "Article deleted successfully");
        } else {
            response.put("message", "Article not found");
        }
        return response;
    }
}
