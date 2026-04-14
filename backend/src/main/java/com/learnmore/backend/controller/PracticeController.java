package com.learnmore.backend.controller;

import com.learnmore.backend.model.PracticeProblem;
import com.learnmore.backend.repository.PracticeProblemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/practice")
@CrossOrigin(origins = "*")
public class PracticeController {

    @Autowired
    private PracticeProblemRepository practiceProblemRepository;

    @GetMapping
    public List<PracticeProblem> getAllProblems() {
        return practiceProblemRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<PracticeProblem> getProblemById(@PathVariable Long id) {
        return practiceProblemRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public PracticeProblem createProblem(@RequestBody PracticeProblem problem) {
        return practiceProblemRepository.save(problem);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProblem(@PathVariable Long id) {
        if (!practiceProblemRepository.existsById(id)) return ResponseEntity.notFound().build();
        practiceProblemRepository.deleteById(id);
        return ResponseEntity.ok("Problem deleted.");
    }
}
