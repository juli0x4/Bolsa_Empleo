package com.bolsaempleo.api.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;

import java.math.BigDecimal;
import java.util.List;

public record JobRequest(
        @NotBlank(message = "La descripción es obligatoria") String descripcion,
        BigDecimal salarioOfrecido,
        boolean esPublico,
        @Valid List<JobRequirementRequest> requisitos
) {}
