package com.bolsaempleo.api.dto;

public record CompanyDashboardResponse(
        Long id,
        String nombre,
        String correoElectronico,
        String localizacion,
        String telefono,
        String descripcion,
        long totalPuestos,
        long puestosActivos
) {}
