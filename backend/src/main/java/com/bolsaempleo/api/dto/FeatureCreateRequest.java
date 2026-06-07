package com.bolsaempleo.api.dto;

import jakarta.validation.constraints.NotBlank;

public record FeatureCreateRequest(
        @NotBlank(message = "El nombre es obligatorio") String nombre,
        Long padreId
) {}
