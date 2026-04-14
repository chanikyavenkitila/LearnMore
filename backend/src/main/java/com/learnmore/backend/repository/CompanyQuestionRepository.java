package com.learnmore.backend.repository;

import com.learnmore.backend.model.CompanyQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CompanyQuestionRepository extends JpaRepository<CompanyQuestion, Long> {
}
