package com.bolsaempleo.api.dto;

public record AdminDashboardResponse(
        long empresasPendientes,
        long oferentesPendientes,
        long totalCaracteristicas
) {}
