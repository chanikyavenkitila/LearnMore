package com.learnmore.backend.repository;

import com.learnmore.backend.model.PracticeQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PracticeQuestionRepository extends JpaRepository<PracticeQuestion, Long> {
}
