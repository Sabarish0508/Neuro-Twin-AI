package com.neurotwin.app.controller;

import com.neurotwin.app.entity.Factory;
import com.neurotwin.app.repository.FactoryRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/factories")
@CrossOrigin(origins = "*")
public class FactoryController {
    private final FactoryRepository repo;
    public FactoryController(FactoryRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Factory> getAll() { return repo.findAll(); }

    @PostMapping
    public Factory create(@RequestBody Factory f) { return repo.save(f); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
