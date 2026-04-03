package com.cts.customer.mapper;

import com.cts.customer.dto.LoanApplicationRequestDTO;
import com.cts.customer.dto.LoanApplicationResponseDTO;
import com.cts.customer.entity.LoanApplication;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface LoanApplicationMapper {

    @Mapping(target = "applicationId", ignore = true)
    @Mapping(target = "applicationDate", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "status", ignore = true)
    LoanApplicationResponseDTO toResponseDTO(LoanApplication entity);

    @Mapping(target = "applicationId", ignore = true)
    @Mapping(target = "applicationDate", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "status", ignore = true)
    LoanApplication toEntity(LoanApplicationRequestDTO dto);

    List<LoanApplicationResponseDTO> toResponseDTOList(List<LoanApplication> entities);
}
