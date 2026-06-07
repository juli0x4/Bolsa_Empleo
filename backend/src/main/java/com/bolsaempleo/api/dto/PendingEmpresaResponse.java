package com.bolsaempleo.api.dto;

import java.time.LocalDateTime;

public record PendingEmpresaResponse(
        Long id,
        String nombre,
        String localizacion,
        String correoElectronico,
        String telefono,
        String descripcion,
        LocalDateTime fechaRegistro
) {}
