package com.learnmore.backend.controller;

import com.learnmore.backend.model.User;
import com.learnmore.backend.model.Enrollment;
import com.learnmore.backend.model.Doubt;
import com.learnmore.backend.repository.UserRepository;
import com.learnmore.backend.repository.EnrollmentRepository;
import com.learnmore.backend.repository.DoubtRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private DoubtRepository doubtRepository;

    // Get ALL users (used by admin dashboard for student count)
    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Get user profile by ID
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return userRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    // Get all enrollments for a specific user
    @GetMapping("/{id}/enrollments")
    public List<Enrollment> getUserEnrollments(@PathVariable Long id) {
        return enrollmentRepository.findByUserId(id);
    }

    // Get all doubts submitted by a specific user
    @GetMapping("/{id}/doubts")
    public List<Doubt> getUserDoubts(@PathVariable Long id) {
        return doubtRepository.findByUserId(id);
    }

    // Enroll a user into a course
    @PostMapping("/{id}/enrollments")
    public ResponseEntity<?> enrollUser(@PathVariable Long id, @RequestBody java.util.Map<String, Long> body) {
        Long courseId = body.get("courseId");
        User user = userRepository.findById(id).orElse(null);
        if (user == null) return ResponseEntity.notFound().build();

        com.learnmore.backend.model.Course course = new com.learnmore.backend.model.Course();
        course.setId(courseId);

        Enrollment enrollment = new Enrollment();
        enrollment.setUser(user);
        enrollment.setCourse(course);
        enrollment.setProgress(0);
        enrollmentRepository.save(enrollment);
        return ResponseEntity.ok("Enrolled successfully!");
    }

    // Submit a doubt for a user
    @PostMapping("/{id}/doubts")
    public ResponseEntity<?> submitDoubt(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) return ResponseEntity.notFound().build();

        Doubt doubt = new Doubt();
        doubt.setUser(user);
        doubt.setQuestion(body.get("question"));
        doubt.setStatus("Pending");
        doubtRepository.save(doubt);
        return ResponseEntity.ok("Doubt submitted!");
    }

    // Update user profile
    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
        return userRepository.findById(id).map(user -> {
            if (body.containsKey("name")) user.setName(body.get("name"));
            if (body.containsKey("phone")) user.setPhone(body.get("phone"));
            if (body.containsKey("bio")) user.setBio(body.get("bio"));
            if (body.containsKey("avatar")) user.setAvatar(body.get("avatar"));
            userRepository.save(user);
            return ResponseEntity.ok(user);
        }).orElse(ResponseEntity.notFound().build());
    }
}
