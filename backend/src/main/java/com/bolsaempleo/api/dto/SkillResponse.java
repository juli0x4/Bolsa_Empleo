package com.bolsaempleo.api.dto;

public record SkillResponse(
        Long featureId,
        String nombre,
        String ruta,
        int nivel
) {}
