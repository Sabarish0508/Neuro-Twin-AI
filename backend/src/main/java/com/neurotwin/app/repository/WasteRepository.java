package com.neurotwin.app.repository;

import com.neurotwin.app.entity.WasteRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface WasteRepository extends JpaRepository<WasteRecord, Long> {}
