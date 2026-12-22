package com.neurotwin.app.controller;

import com.neurotwin.app.entity.ProductionRecord;
import com.neurotwin.app.repository.ProductionRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/production")
@CrossOrigin(origins = "*")
public class ProductionController {

    private final ProductionRepository productionRepository;

    public ProductionController(ProductionRepository productionRepository) {
        this.productionRepository = productionRepository;
    }

    @GetMapping
    public List<ProductionRecord> getProductionRecords() {
        return productionRepository.findAll();
    }

    @PostMapping
    public ProductionRecord createRecord(@RequestBody ProductionRecord record) {
        return productionRepository.save(record);
    }
}
