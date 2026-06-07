package com.bolsaempleo.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record OferenteRegistroRequest(
        @NotBlank(message = "La identificación es obligatoria") String identificacion,
        @NotBlank(message = "El nombre es obligatorio") String nombre,
        @NotBlank(message = "El primer apellido es obligatorio") String primerApellido,
        String nacionalidad,
        String telefono,
        @NotBlank(message = "El correo es obligatorio") @Email(message = "Formato de correo inválido") String correoElectronico,
        String lugarResidencia
) {}
