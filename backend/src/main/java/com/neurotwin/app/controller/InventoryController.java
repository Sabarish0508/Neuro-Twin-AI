package com.neurotwin.app.controller;

import com.neurotwin.app.entity.InventoryItem;
import com.neurotwin.app.repository.InventoryRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/inventory")
@CrossOrigin(origins = "*")
public class InventoryController {
    private final InventoryRepository repo;
    public InventoryController(InventoryRepository repo) { this.repo = repo; }

    @GetMapping
    public List<InventoryItem> getAll() { return repo.findAll(); }

    @PostMapping
    public InventoryItem create(@RequestBody InventoryItem item) { return repo.save(item); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
