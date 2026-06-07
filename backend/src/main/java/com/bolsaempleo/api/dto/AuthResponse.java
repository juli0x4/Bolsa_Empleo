package com.bolsaempleo.api.dto;

public record AuthResponse(
        String token,
        String role,
        Long userId,
        String username,
        String displayName
) {}
