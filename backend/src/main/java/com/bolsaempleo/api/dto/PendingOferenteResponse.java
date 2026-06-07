package com.bolsaempleo.api.dto;

import java.time.LocalDateTime;

public record PendingOferenteResponse(
        Long id,
        String identificacion,
        String nombreCompleto,
        String nacionalidad,
        String telefono,
        String correoElectronico,
        String lugarResidencia,
        LocalDateTime fechaRegistro
) {}
