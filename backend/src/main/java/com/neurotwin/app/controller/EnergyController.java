package com.neurotwin.app.controller;

import com.neurotwin.app.entity.EnergyUsage;
import com.neurotwin.app.repository.EnergyRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/energy")
@CrossOrigin(origins = "*")
public class EnergyController {
    private final EnergyRepository repo;
    public EnergyController(EnergyRepository repo) { this.repo = repo; }

    @GetMapping
    public List<EnergyUsage> getAll() { return repo.findAll(); }

    @PostMapping
    public EnergyUsage create(@RequestBody EnergyUsage e) { return repo.save(e); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
