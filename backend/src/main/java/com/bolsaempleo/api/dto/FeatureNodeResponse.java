package com.bolsaempleo.api.dto;

import java.util.List;

public record FeatureNodeResponse(
        Long id,
        String nombre,
        String ruta,
        List<FeatureNodeResponse> hijos
) {}
