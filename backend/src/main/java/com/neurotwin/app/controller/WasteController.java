package com.neurotwin.app.controller;

import com.neurotwin.app.entity.WasteRecord;
import com.neurotwin.app.repository.WasteRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/waste")
@CrossOrigin(origins = "*")
public class WasteController {
    private final WasteRepository repo;
    public WasteController(WasteRepository repo) { this.repo = repo; }

    @GetMapping
    public List<WasteRecord> getAll() { return repo.findAll(); }

    @PostMapping
    public WasteRecord create(@RequestBody WasteRecord w) { return repo.save(w); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
