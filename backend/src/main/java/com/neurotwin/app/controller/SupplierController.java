package com.neurotwin.app.controller;

import com.neurotwin.app.entity.Supplier;
import com.neurotwin.app.repository.SupplierRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/suppliers")
@CrossOrigin(origins = "*")
public class SupplierController {
    private final SupplierRepository repo;
    public SupplierController(SupplierRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Supplier> getAll() { return repo.findAll(); }

    @PostMapping
    public Supplier create(@RequestBody Supplier s) { return repo.save(s); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
