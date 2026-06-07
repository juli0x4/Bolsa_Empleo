package com.bolsaempleo.api.controller;

import com.bolsaempleo.api.dto.AuthResponse;
import com.bolsaempleo.api.dto.LoginRequest;
import com.bolsaempleo.api.dto.UserSummaryResponse;
import com.bolsaempleo.model.Administrador;
import com.bolsaempleo.model.Empresa;
import com.bolsaempleo.model.Oferente;
import com.bolsaempleo.repository.AdministradorRepository;
import com.bolsaempleo.repository.EmpresaRepository;
import com.bolsaempleo.repository.OferenteRepository;
import com.bolsaempleo.security.CustomUserDetails;
import com.bolsaempleo.security.jwt.JwtService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final AdministradorRepository administradorRepository;
    private final EmpresaRepository empresaRepository;
    private final OferenteRepository oferenteRepository;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        var authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password())
        );
        CustomUserDetails principal = (CustomUserDetails) authentication.getPrincipal();
        String displayName = resolveDisplayName(principal);
        String token = jwtService.generateToken(principal);
        return ResponseEntity.ok(new AuthResponse(token, principal.getRole(), principal.getId(), principal.getUsername(), displayName));
    }

    @GetMapping("/me")
    public ResponseEntity<UserSummaryResponse> me(@AuthenticationPrincipal CustomUserDetails principal) {
        if (principal == null) {
            return ResponseEntity.status(401).build();
        }
        return ResponseEntity.ok(new UserSummaryResponse(principal.getId(), principal.getUsername(), principal.getRole(), resolveDisplayName(principal)));
    }

    private String resolveDisplayName(CustomUserDetails principal) {
        return switch (principal.getRole()) {
            case "ROLE_ADMIN" -> administradorRepository.findById(principal.getId()).map(Administrador::getNombre).orElse(principal.getUsername());
            case "ROLE_EMPRESA" -> empresaRepository.findById(principal.getId()).map(Empresa::getNombre).orElse(principal.getUsername());
            case "ROLE_OFERENTE" -> oferenteRepository.findById(principal.getId()).map(Oferente::getNombreCompleto).orElse(principal.getUsername());
            default -> principal.getUsername();
        };
    }
}
