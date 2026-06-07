package com.bolsaempleo.api.controller;

import com.bolsaempleo.api.dto.CandidateDashboardResponse;
import com.bolsaempleo.api.dto.JobResponse;
import com.bolsaempleo.api.dto.MessageResponse;
import com.bolsaempleo.api.dto.SkillRequest;
import com.bolsaempleo.api.dto.SkillResponse;
import com.bolsaempleo.api.mapper.ApiMapper;
import com.bolsaempleo.model.Oferente;
import com.bolsaempleo.security.CustomUserDetails;
import com.bolsaempleo.service.CvStorageService;
import com.bolsaempleo.service.OferenteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/candidate")
@RequiredArgsConstructor
public class CandidateApiController {

    private final OferenteService oferenteService;
    private final CvStorageService cvStorageService;
    private final com.bolsaempleo.service.PuestoService puestoService;
    private final ApiMapper apiMapper;

    @GetMapping("/dashboard")
    public CandidateDashboardResponse dashboard(@AuthenticationPrincipal CustomUserDetails user) {
        Oferente oferente = getOferente(user);
        return new CandidateDashboardResponse(
                oferente.getId(),
                oferente.getIdentificacion(),
                oferente.getNombreCompleto(),
                oferente.getCorreoElectronico(),
                oferente.getTelefono(),
                oferente.getNacionalidad(),
                oferente.getLugarResidencia(),
                oferente.getCvPath() != null,
                oferenteService.obtenerHabilidades(oferente.getId()).size()
        );
    }

    @GetMapping("/skills")
    public List<SkillResponse> skills(@AuthenticationPrincipal CustomUserDetails user) {
        return oferenteService.obtenerHabilidades(user.getId()).stream().map(apiMapper::toSkill).toList();
    }

    @GetMapping("/jobs/search")
    public List<JobResponse> jobs(@RequestParam(value = "featureIds", required = false) List<Long> featureIds) {
        return puestoService.buscarParaOferente(featureIds).stream().map(apiMapper::toJob).toList();
    }

    @PostMapping("/skills")
    public MessageResponse saveSkill(@AuthenticationPrincipal CustomUserDetails user,
                                     @Valid @RequestBody SkillRequest request) {
        oferenteService.guardarHabilidad(user.getId(), request.featureId(), request.nivel());
        return new MessageResponse("Habilidad guardada correctamente.");
    }

    @DeleteMapping("/skills/{featureId}")
    public MessageResponse deleteSkill(@AuthenticationPrincipal CustomUserDetails user,
                                       @PathVariable Long featureId) {
        oferenteService.eliminarHabilidad(user.getId(), featureId);
        return new MessageResponse("Habilidad eliminada correctamente.");
    }

    @PostMapping("/cv")
    public MessageResponse uploadCv(@AuthenticationPrincipal CustomUserDetails user,
                                    @RequestParam("file") MultipartFile file) throws Exception {
        String path = cvStorageService.store(file, user.getId());
        oferenteService.actualizarCv(user.getId(), path);
        return new MessageResponse("Currículo subido correctamente.");
    }

    private Oferente getOferente(CustomUserDetails user) {
        return oferenteService.findById(user.getId()).orElseThrow(() -> new IllegalStateException("Oferente no encontrado."));
    }
}
