package com.neurotwin.app.controller;

import com.neurotwin.app.entity.MaintenanceLog;
import com.neurotwin.app.repository.MaintenanceLogRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/maintenance")
@CrossOrigin(origins = "*")
public class MaintenanceController {
    private final MaintenanceLogRepository repo;
    public MaintenanceController(MaintenanceLogRepository repo) { this.repo = repo; }

    @GetMapping
    public List<MaintenanceLog> getAll() { return repo.findAll(); }

    @PostMapping
    public MaintenanceLog create(@RequestBody MaintenanceLog m) { return repo.save(m); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
