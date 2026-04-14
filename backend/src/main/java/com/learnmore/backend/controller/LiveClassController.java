package com.learnmore.backend.controller;

import com.learnmore.backend.model.LiveClass;
import com.learnmore.backend.repository.LiveClassRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/liveclasses")
@CrossOrigin(origins = "*")
public class LiveClassController {

    @Autowired
    private LiveClassRepository liveClassRepository;

    @GetMapping
    public List<LiveClass> getAllClasses() {
        return liveClassRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<LiveClass> getClassById(@PathVariable Long id) {
        return liveClassRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public LiveClass createLiveClass(@RequestBody LiveClass liveClass) {
        return liveClassRepository.save(liveClass);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteClass(@PathVariable Long id) {
        if (!liveClassRepository.existsById(id)) return ResponseEntity.notFound().build();
        liveClassRepository.deleteById(id);
        return ResponseEntity.ok("Live class deleted.");
    }
}
