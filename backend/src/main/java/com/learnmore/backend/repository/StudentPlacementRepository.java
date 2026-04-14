package com.learnmore.backend.repository;

import com.learnmore.backend.model.StudentPlacement;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentPlacementRepository extends JpaRepository<StudentPlacement, Long> {
}
