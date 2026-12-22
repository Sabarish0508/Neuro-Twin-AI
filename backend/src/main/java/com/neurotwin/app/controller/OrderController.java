package com.neurotwin.app.controller;

import com.neurotwin.app.entity.OrderRecord;
import com.neurotwin.app.repository.OrderRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {
    private final OrderRepository repo;
    public OrderController(OrderRepository repo) { this.repo = repo; }

    @GetMapping
    public List<OrderRecord> getAll() { return repo.findAll(); }

    @PostMapping
    public OrderRecord create(@RequestBody OrderRecord o) { return repo.save(o); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
