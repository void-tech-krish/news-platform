package com.news.sqlservice.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service
public class JWTService {

    private final String key =
            "dfygfygvidkjvhruiyfervuoefviheruireghigh";

    public String generateJWT(String username, String role) {

        SecretKey skey =
                Keys.hmacShaKeyFor(key.getBytes());

        Map<String, String> claims =
                new HashMap<>();

        claims.put("un", username);
        claims.put("role", role);

        return Jwts.builder()
                .claims(claims)
                .issuedAt(new Date())
                .expiration(
                        new Date(System.currentTimeMillis() + 86400000)
                )
                .signWith(skey)
                .compact();
    }

    public Map<String, String> validateJWT(String token) throws Exception {

        SecretKey skey =
                Keys.hmacShaKeyFor(key.getBytes());

        Claims claims = Jwts.parser()
                .verifyWith(skey)
                .build()
                .parseSignedClaims(token)
                .getPayload();

        Map<String, String> data = new HashMap<>();

        data.put("username", claims.get("un").toString());
        data.put("role", claims.get("role").toString());

        return data;
    }
}
