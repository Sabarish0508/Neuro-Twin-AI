package com.neurotwin.app.controller;

import com.neurotwin.app.entity.Recommendation;
import com.neurotwin.app.repository.RecommendationRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
@CrossOrigin(origins = "*")
public class RecommendationController {

    private final RecommendationRepository recommendationRepository;

    public RecommendationController(RecommendationRepository recommendationRepository) {
        this.recommendationRepository = recommendationRepository;
    }

    @GetMapping
    public List<Recommendation> getAllRecommendations() {
        return recommendationRepository.findAll();
    }

    @PutMapping("/{id}/execute")
    public ResponseEntity<Recommendation> executeRecommendation(@PathVariable Long id) {
        return recommendationRepository.findById(id).map(rec -> {
            rec.setStatus("Executed");
            return ResponseEntity.ok(recommendationRepository.save(rec));
        }).orElse(ResponseEntity.notFound().build());
    }
}
