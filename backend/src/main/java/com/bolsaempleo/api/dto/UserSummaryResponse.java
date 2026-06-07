package com.bolsaempleo.api.dto;

public record UserSummaryResponse(
        Long userId,
        String username,
        String role,
        String displayName
) {}
