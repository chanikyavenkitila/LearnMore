package com.learnmore.backend.repository;

import com.learnmore.backend.model.PracticeProblem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PracticeProblemRepository extends JpaRepository<PracticeProblem, Long> {
}
