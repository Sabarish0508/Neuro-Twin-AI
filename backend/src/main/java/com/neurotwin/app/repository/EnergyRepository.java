package com.neurotwin.app.repository;

import com.neurotwin.app.entity.EnergyUsage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EnergyRepository extends JpaRepository<EnergyUsage, Long> {}
