package com.cts.disbursement.mapper;

import com.cts.disbursement.dto.DisbursementRequestDTO;
import com.cts.disbursement.dto.DisbursementResponseDTO;
import com.cts.disbursement.entity.Disbursement;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface DisbursementMapper {

    @Mapping(target = "disbursementId", ignore = true)
    @Mapping(target = "status", ignore = true)
    DisbursementResponseDTO toResponseDTO(Disbursement entity);

    @Mapping(target = "disbursementId", ignore = true)
    @Mapping(target = "status", ignore = true)
    Disbursement toEntity(DisbursementRequestDTO dto);

    List<DisbursementResponseDTO> toResponseDTOList(List<Disbursement> entities);
}
