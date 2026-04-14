package com.learnmore.backend.repository;

import com.learnmore.backend.model.QuizOption;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuizOptionRepository extends JpaRepository<QuizOption, Long> {
}
