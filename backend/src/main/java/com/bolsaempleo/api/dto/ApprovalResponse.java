package com.bolsaempleo.api.dto;

public record ApprovalResponse(
        String message,
        String generatedPassword
) {}
