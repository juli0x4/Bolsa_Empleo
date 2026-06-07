package com.bolsaempleo.api.dto;

import java.util.List;

public record CandidateDetailResponse(
        Long id,
        String identificacion,
        String nombreCompleto,
        String nacionalidad,
        String telefono,
        String correoElectronico,
        String lugarResidencia,
        String cvUrl,
        List<SkillResponse> habilidades
) {}
