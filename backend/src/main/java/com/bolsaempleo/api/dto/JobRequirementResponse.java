package com.bolsaempleo.api.dto;

public record JobRequirementResponse(
        Long featureId,
        String nombre,
        String ruta,
        int nivel
) {}
