package com.learnmore.backend.controller;

import com.learnmore.backend.model.QuizQuestion;
import com.learnmore.backend.repository.QuizQuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz")
@CrossOrigin(origins = "*") // Allows the frontend to connect from any port
public class QuizController {

    @Autowired
    private QuizQuestionRepository quizQuestionRepository;

    @GetMapping("/questions")
    public List<QuizQuestion> getAllQuestions() {
        return quizQuestionRepository.findAll();
    }

    @PostMapping("/questions")
    public QuizQuestion createQuestion(@RequestBody QuizQuestion question) {
        return quizQuestionRepository.save(question);
    }

    @DeleteMapping("/questions/{id}")
    public ResponseEntity<?> deleteQuestion(@PathVariable Long id) {
        if (!quizQuestionRepository.existsById(id)) return ResponseEntity.notFound().build();
        quizQuestionRepository.deleteById(id);
        return ResponseEntity.ok("Question deleted.");
    }
}
