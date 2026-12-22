package com.neurotwin.app.repository;

import com.neurotwin.app.entity.QualityReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface QualityReportRepository extends JpaRepository<QualityReport, Long> {}
