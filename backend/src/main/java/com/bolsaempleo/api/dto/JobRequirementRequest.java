package com.bolsaempleo.api.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record JobRequirementRequest(
        @NotNull(message = "La característica es obligatoria") Long featureId,
        @NotNull(message = "El nivel es obligatorio") @Min(1) @Max(5) Integer level
) {}
