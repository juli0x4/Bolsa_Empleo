package com.bolsaempleo.api.controller;

import com.bolsaempleo.api.dto.*;
import com.bolsaempleo.api.mapper.ApiMapper;
import com.bolsaempleo.model.Empresa;
import com.bolsaempleo.model.Oferente;
import com.bolsaempleo.service.CaracteristicaService;
import com.bolsaempleo.service.EmpresaService;
import com.bolsaempleo.service.OferenteService;
import com.bolsaempleo.service.PuestoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicController {

    private final EmpresaService empresaService;
    private final OferenteService oferenteService;
    private final PuestoService puestoService;
    private final CaracteristicaService caracteristicaService;
    private final ApiMapper apiMapper;

    @GetMapping("/jobs/latest")
    public List<JobResponse> latestJobs() {
        return puestoService.obtenerUltimosPublicos().stream().map(apiMapper::toJob).toList();
    }

    @GetMapping("/jobs/search")
    public List<JobResponse> searchJobs(@RequestParam(value = "featureIds", required = false) List<Long> featureIds) {
        return puestoService.buscarPublicos(featureIds).stream().map(apiMapper::toJob).toList();
    }

    @GetMapping("/features/tree")
    public List<FeatureNodeResponse> featureTree() {
        return caracteristicaService.obtenerRaices().stream().map(apiMapper::toFeatureNode).toList();
    }

    @PostMapping("/register/company")
    public ResponseEntity<MessageResponse> registerCompany(@Valid @RequestBody EmpresaRegistroRequest request) {
        Empresa empresa = new Empresa();
        empresa.setNombre(request.nombre());
        empresa.setLocalizacion(request.localizacion());
        empresa.setCorreoElectronico(request.correoElectronico());
        empresa.setTelefono(request.telefono());
        empresa.setDescripcion(request.descripcion());
        empresaService.registrar(empresa);
        return ResponseEntity.ok(new MessageResponse("Registro de empresa enviado correctamente. Un administrador debe aprobarlo."));
    }

    @PostMapping("/register/candidate")
    public ResponseEntity<MessageResponse> registerCandidate(@Valid @RequestBody OferenteRegistroRequest request) {
        Oferente oferente = new Oferente();
        oferente.setIdentificacion(request.identificacion());
        oferente.setNombre(request.nombre());
        oferente.setPrimerApellido(request.primerApellido());
        oferente.setNacionalidad(request.nacionalidad());
        oferente.setTelefono(request.telefono());
        oferente.setCorreoElectronico(request.correoElectronico());
        oferente.setLugarResidencia(request.lugarResidencia());
        oferenteService.registrar(oferente);
        return ResponseEntity.ok(new MessageResponse("Registro de oferente enviado correctamente. Un administrador debe aprobarlo."));
    }
}
