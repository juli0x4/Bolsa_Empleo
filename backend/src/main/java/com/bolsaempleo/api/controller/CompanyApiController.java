package com.bolsaempleo.api.controller;

import com.bolsaempleo.api.dto.*;
import com.bolsaempleo.api.mapper.ApiMapper;
import com.bolsaempleo.dto.MatchingResultDTO;
import com.bolsaempleo.model.Empresa;
import com.bolsaempleo.model.Oferente;
import com.bolsaempleo.model.Puesto;
import com.bolsaempleo.security.CustomUserDetails;
import com.bolsaempleo.service.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.net.MalformedURLException;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/company")
@RequiredArgsConstructor
public class CompanyApiController {

    private final EmpresaService empresaService;
    private final PuestoService puestoService;
    private final MatchingService matchingService;
    private final OferenteService oferenteService;
    private final CvStorageService cvStorageService;
    private final ApiMapper apiMapper;

    @GetMapping("/dashboard")
    public CompanyDashboardResponse dashboard(@AuthenticationPrincipal CustomUserDetails user) {
        Empresa empresa = getEmpresa(user);
        List<Puesto> puestos = puestoService.obtenerPorEmpresa(empresa.getId());
        long activos = puestos.stream().filter(Puesto::isActivo).count();
        return new CompanyDashboardResponse(
                empresa.getId(), empresa.getNombre(), empresa.getCorreoElectronico(), empresa.getLocalizacion(),
                empresa.getTelefono(), empresa.getDescripcion(), puestos.size(), activos
        );
    }

    @GetMapping("/jobs")
    public List<JobResponse> jobs(@AuthenticationPrincipal CustomUserDetails user) {
        return puestoService.obtenerPorEmpresa(user.getId()).stream().map(apiMapper::toJob).toList();
    }

    @PostMapping("/jobs")
    public JobResponse createJob(@AuthenticationPrincipal CustomUserDetails user,
                                 @Valid @RequestBody JobRequest request) {
        Empresa empresa = getEmpresa(user);
        List<Long> ids = new ArrayList<>();
        List<Integer> levels = new ArrayList<>();
        if (request.requisitos() != null) {
            request.requisitos().forEach(item -> {
                ids.add(item.featureId());
                levels.add(item.level());
            });
        }
        Puesto puesto = puestoService.publicar(empresa, request.descripcion(), request.salarioOfrecido(), request.esPublico(), ids, levels);
        return apiMapper.toJob(puestoService.findById(puesto.getId()).orElseThrow());
    }

    @PutMapping("/jobs/{id}")
    public JobResponse updateJob(@AuthenticationPrincipal CustomUserDetails user,
                                 @PathVariable Long id,
                                 @Valid @RequestBody JobRequest request) {
        getPuestoDeEmpresa(id, user.getId());
        List<Long> ids = new ArrayList<>();
        List<Integer> levels = new ArrayList<>();
        if (request.requisitos() != null) {
            request.requisitos().forEach(item -> {
                ids.add(item.featureId());
                levels.add(item.level());
            });
        }
        puestoService.actualizar(id, request.descripcion(), request.salarioOfrecido(), request.esPublico(), ids, levels);
        return apiMapper.toJob(puestoService.findById(id).orElseThrow());
    }

    @PostMapping("/jobs/{id}/deactivate")
    public MessageResponse deactivateJob(@AuthenticationPrincipal CustomUserDetails user,
                                         @PathVariable Long id) {
        getPuestoDeEmpresa(id, user.getId());
        puestoService.desactivar(id);
        return new MessageResponse("Puesto desactivado correctamente.");
    }

    @GetMapping("/jobs/{id}/candidates")
    public List<MatchResponse> candidates(@AuthenticationPrincipal CustomUserDetails user,
                                          @PathVariable Long id) {
        Puesto puesto = getPuestoDeEmpresa(id, user.getId());
        List<MatchingResultDTO> results = matchingService.buscarCandidatos(puesto);
        return results.stream().map(apiMapper::toMatch).toList();
    }

    @GetMapping("/candidates/{id}")
    public CandidateDetailResponse candidateDetail(@PathVariable Long id) {
        Oferente oferente = oferenteService.findById(id).orElseThrow(() -> new IllegalArgumentException("Oferente no encontrado."));
        return apiMapper.toCandidateDetail(oferente, oferenteService.obtenerHabilidades(id));
    }

    @GetMapping("/candidates/{id}/cv")
    public ResponseEntity<Resource> candidateCv(@PathVariable Long id) throws MalformedURLException {
        Oferente oferente = oferenteService.findById(id).orElseThrow(() -> new IllegalArgumentException("Oferente no encontrado."));
        if (oferente.getCvPath() == null) {
            return ResponseEntity.notFound().build();
        }
        Path file = cvStorageService.load(oferente.getCvPath());
        Resource resource = new UrlResource(file.toUri());
        if (!resource.exists()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"cv_" + id + ".pdf\"")
                .body(resource);
    }

    private Empresa getEmpresa(CustomUserDetails user) {
        return empresaService.findById(user.getId()).orElseThrow(() -> new IllegalStateException("Empresa no encontrada."));
    }

    private Puesto getPuestoDeEmpresa(Long puestoId, Long empresaId) {
        Puesto puesto = puestoService.findById(puestoId).orElseThrow(() -> new IllegalArgumentException("Puesto no encontrado."));
        if (!puesto.getEmpresa().getId().equals(empresaId)) {
            throw new IllegalArgumentException("No tienes acceso a ese puesto.");
        }
        return puesto;
    }
}
