package com.neurotwin.app.controller;

import com.neurotwin.app.entity.QualityReport;
import com.neurotwin.app.repository.QualityReportRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/quality")
@CrossOrigin(origins = "*")
public class QualityController {
    private final QualityReportRepository repo;
    public QualityController(QualityReportRepository repo) { this.repo = repo; }

    @GetMapping
    public List<QualityReport> getAll() { return repo.findAll(); }

    @PostMapping
    public QualityReport create(@RequestBody QualityReport q) { return repo.save(q); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
