package com.bolsaempleo.api.mapper;

import com.bolsaempleo.api.dto.*;
import com.bolsaempleo.dto.MatchingResultDTO;
import com.bolsaempleo.model.*;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class ApiMapper {

    public FeatureNodeResponse toFeatureNode(Caracteristica caracteristica) {
        List<FeatureNodeResponse> hijos = caracteristica.getHijos() == null
                ? List.of()
                : caracteristica.getHijos().stream().map(this::toFeatureNode).toList();
        return new FeatureNodeResponse(caracteristica.getId(), caracteristica.getNombre(), caracteristica.getRuta(), hijos);
    }

    public FeatureFlatResponse toFeatureFlat(Caracteristica caracteristica) {
        return new FeatureFlatResponse(
                caracteristica.getId(),
                caracteristica.getNombre(),
                caracteristica.getRuta(),
                caracteristica.getPadre() == null ? null : caracteristica.getPadre().getId()
        );
    }

    public JobResponse toJob(Puesto puesto) {
        return new JobResponse(
                puesto.getId(),
                puesto.getEmpresa().getNombre(),
                puesto.getDescripcion(),
                puesto.getSalarioOfrecido(),
                puesto.isEsPublico(),
                puesto.isActivo(),
                puesto.getFechaRegistro(),
                puesto.getRequisitos().stream().map(this::toRequirement).toList()
        );
    }

    public JobRequirementResponse toRequirement(RequisitoPuesto requisito) {
        return new JobRequirementResponse(
                requisito.getCaracteristica().getId(),
                requisito.getCaracteristica().getNombre(),
                requisito.getCaracteristica().getRuta(),
                requisito.getNivelRequerido()
        );
    }

    public PendingEmpresaResponse toPending(Empresa empresa) {
        return new PendingEmpresaResponse(
                empresa.getId(), empresa.getNombre(), empresa.getLocalizacion(), empresa.getCorreoElectronico(),
                empresa.getTelefono(), empresa.getDescripcion(), empresa.getFechaRegistro()
        );
    }

    public PendingOferenteResponse toPending(Oferente oferente) {
        return new PendingOferenteResponse(
                oferente.getId(), oferente.getIdentificacion(), oferente.getNombreCompleto(), oferente.getNacionalidad(),
                oferente.getTelefono(), oferente.getCorreoElectronico(), oferente.getLugarResidencia(), oferente.getFechaRegistro()
        );
    }

    public SkillResponse toSkill(HabilidadOferente habilidad) {
        return new SkillResponse(
                habilidad.getCaracteristica().getId(),
                habilidad.getCaracteristica().getNombre(),
                habilidad.getCaracteristica().getRuta(),
                habilidad.getNivel()
        );
    }

    public MatchResponse toMatch(MatchingResultDTO dto) {
        return new MatchResponse(
                dto.getOferente().getId(),
                dto.getOferente().getNombreCompleto(),
                dto.getOferente().getCorreoElectronico(),
                dto.getOferente().getLugarResidencia(),
                dto.getOferente().getCvPath() != null,
                dto.getRequisitosCumplidos(),
                dto.getTotalRequisitos(),
                dto.getPorcentajeCoincidencia()
        );
    }

    public CandidateDetailResponse toCandidateDetail(Oferente oferente, List<HabilidadOferente> habilidades) {
        return new CandidateDetailResponse(
                oferente.getId(),
                oferente.getIdentificacion(),
                oferente.getNombreCompleto(),
                oferente.getNacionalidad(),
                oferente.getTelefono(),
                oferente.getCorreoElectronico(),
                oferente.getLugarResidencia(),
                oferente.getCvPath() == null ? null : "/api/company/candidates/" + oferente.getId() + "/cv",
                habilidades.stream().map(this::toSkill).toList()
        );
    }
}
