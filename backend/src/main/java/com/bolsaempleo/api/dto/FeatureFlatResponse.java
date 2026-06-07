package com.bolsaempleo.api.dto;

public record FeatureFlatResponse(
        Long id,
        String nombre,
        String ruta,
        Long padreId
) {}
