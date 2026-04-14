package com.learnmore.backend.controller;

import com.learnmore.backend.model.Doubt;
import com.learnmore.backend.repository.DoubtRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/doubts")
@CrossOrigin(origins = "*")
public class DoubtController {

    @Autowired
    private DoubtRepository doubtRepository;

    // Admin: Get ALL doubts
    @GetMapping
    public List<Doubt> getAllDoubts() {
        return doubtRepository.findAll();
    }

    // Student: Get doubts by their email
    @GetMapping("/my/{email}")
    public List<Doubt> getDoubtsByEmail(@PathVariable String email) {
        return doubtRepository.findAll().stream()
            .filter(d -> email.equalsIgnoreCase(d.getStudentEmail()))
            .toList();
    }

    // Student: Submit a new doubt
    @PostMapping
    public Doubt createDoubt(@RequestBody Doubt doubt) {
        doubt.setStatus("Pending");
        return doubtRepository.save(doubt);
    }

    // Admin: Reply and resolve a doubt
    @PostMapping("/{id}/reply")
    public ResponseEntity<?> replyToDoubt(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return doubtRepository.findById(id).map(doubt -> {
            doubt.setReply(body.get("reply"));
            doubt.setStatus("Resolved");
            doubtRepository.save(doubt);
            return ResponseEntity.ok("Reply saved and doubt resolved.");
        }).orElse(ResponseEntity.notFound().build());
    }

    // Admin count — for dashboard
    @GetMapping("/count")
    public Map<String, Long> getCounts() {
        List<Doubt> all = doubtRepository.findAll();
        long pending = all.stream().filter(d -> "Pending".equals(d.getStatus())).count();
        return Map.of("total", (long) all.size(), "pending", pending);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDoubt(@PathVariable Long id) {
        if (!doubtRepository.existsById(id)) return ResponseEntity.notFound().build();
        doubtRepository.deleteById(id);
        return ResponseEntity.ok("Doubt deleted.");
    }
}
