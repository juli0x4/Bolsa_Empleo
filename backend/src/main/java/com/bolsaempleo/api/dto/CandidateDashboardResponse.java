package com.bolsaempleo.api.dto;

public record CandidateDashboardResponse(
        Long id,
        String identificacion,
        String nombreCompleto,
        String correoElectronico,
        String telefono,
        String nacionalidad,
        String lugarResidencia,
        boolean tieneCv,
        int totalHabilidades
) {}
