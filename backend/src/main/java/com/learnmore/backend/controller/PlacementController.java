package com.learnmore.backend.controller;

import com.learnmore.backend.model.Placement;
import com.learnmore.backend.repository.PlacementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/placements")
@CrossOrigin(origins = "*")
public class PlacementController {

    @Autowired
    private PlacementRepository placementRepository;

    @GetMapping
    public List<Placement> getAllPlacements() {
        return placementRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Placement> getPlacementById(@PathVariable Long id) {
        return placementRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Placement createPlacement(@RequestBody Placement placement) {
        return placementRepository.save(placement);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePlacement(@PathVariable Long id) {
        if (!placementRepository.existsById(id)) return ResponseEntity.notFound().build();
        placementRepository.deleteById(id);
        return ResponseEntity.ok("Placement deleted.");
    }
}
