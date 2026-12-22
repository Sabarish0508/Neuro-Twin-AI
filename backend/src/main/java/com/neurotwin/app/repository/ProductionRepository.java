package com.neurotwin.app.repository;

import com.neurotwin.app.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductionRepository extends JpaRepository<ProductionRecord, Long> {}
