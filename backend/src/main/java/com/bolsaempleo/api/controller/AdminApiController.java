package com.bolsaempleo.api.controller;

import com.bolsaempleo.api.dto.*;
import com.bolsaempleo.api.mapper.ApiMapper;
import com.bolsaempleo.service.CaracteristicaService;
import com.bolsaempleo.service.EmpresaService;
import com.bolsaempleo.service.OferenteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminApiController {

    private final EmpresaService empresaService;
    private final OferenteService oferenteService;
    private final CaracteristicaService caracteristicaService;
    private final ApiMapper apiMapper;

    @GetMapping("/dashboard")
    public AdminDashboardResponse dashboard() {
        return new AdminDashboardResponse(
                empresaService.obtenerPendientes().size(),
                oferenteService.obtenerPendientes().size(),
                caracteristicaService.findAll().size()
        );
    }

    @GetMapping("/companies/pending")
    public List<PendingEmpresaResponse> pendingCompanies() {
        return empresaService.obtenerPendientes().stream().map(apiMapper::toPending).toList();
    }

    @PostMapping("/companies/{id}/approve")
    public ApprovalResponse approveCompany(@PathVariable Long id) {
        String password = empresaService.aprobarYGenerarClave(id);
        return new ApprovalResponse("Empresa aprobada correctamente.", password);
    }

    @GetMapping("/candidates/pending")
    public List<PendingOferenteResponse> pendingCandidates() {
        return oferenteService.obtenerPendientes().stream().map(apiMapper::toPending).toList();
    }

    @PostMapping("/candidates/{id}/approve")
    public ApprovalResponse approveCandidate(@PathVariable Long id) {
        String password = oferenteService.aprobarYGenerarClave(id);
        return new ApprovalResponse("Oferente aprobado correctamente.", password);
    }

    @GetMapping("/features/tree")
    public List<FeatureNodeResponse> featureTree() {
        return caracteristicaService.obtenerRaices().stream().map(apiMapper::toFeatureNode).toList();
    }

    @GetMapping("/features/flat")
    public List<FeatureFlatResponse> flatFeatures() {
        return caracteristicaService.findAll().stream().map(apiMapper::toFeatureFlat).toList();
    }

    @PostMapping("/features")
    public FeatureFlatResponse createFeature(@Valid @RequestBody FeatureCreateRequest request) {
        return apiMapper.toFeatureFlat(caracteristicaService.crear(request.nombre(), request.padreId()));
    }

    @DeleteMapping("/features/{id}")
    public MessageResponse deleteFeature(@PathVariable Long id) {
        caracteristicaService.eliminar(id);
        return new MessageResponse("Característica eliminada correctamente.");
    }
}
