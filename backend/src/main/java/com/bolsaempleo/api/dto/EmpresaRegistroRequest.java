package com.bolsaempleo.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record EmpresaRegistroRequest(
        @NotBlank(message = "El nombre es obligatorio") String nombre,
        String localizacion,
        @NotBlank(message = "El correo es obligatorio") @Email(message = "Formato de correo inválido") String correoElectronico,
        String telefono,
        String descripcion
) {}
