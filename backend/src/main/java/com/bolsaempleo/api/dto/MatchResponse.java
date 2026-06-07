package com.bolsaempleo.api.dto;

public record MatchResponse(
        Long oferenteId,
        String nombreCompleto,
        String correoElectronico,
        String lugarResidencia,
        boolean tieneCv,
        int requisitosCumplidos,
        int totalRequisitos,
        double porcentajeCoincidencia
) {}
