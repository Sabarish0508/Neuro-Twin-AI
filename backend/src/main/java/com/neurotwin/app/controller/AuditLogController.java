package com.neurotwin.app.controller;

import com.neurotwin.app.entity.AuditLog;
import com.neurotwin.app.repository.AuditLogRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/audit-logs")
@CrossOrigin(origins = "*")
public class AuditLogController {
    private final AuditLogRepository repo;
    public AuditLogController(AuditLogRepository repo) { this.repo = repo; }

    @GetMapping
    public List<AuditLog> getAll() { return repo.findAll(); }

    @PostMapping
    public AuditLog create(@RequestBody AuditLog a) { return repo.save(a); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
