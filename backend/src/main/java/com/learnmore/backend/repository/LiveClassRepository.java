package com.learnmore.backend.repository;

import com.learnmore.backend.model.LiveClass;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LiveClassRepository extends JpaRepository<LiveClass, Long> {
}
