package com.bolsaempleo.api.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record JobResponse(
        Long id,
        String empresaNombre,
        String descripcion,
        BigDecimal salarioOfrecido,
        boolean esPublico,
        boolean activo,
        LocalDateTime fechaRegistro,
        List<JobRequirementResponse> requisitos
) {}
