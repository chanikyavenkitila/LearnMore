package com.learnmore.backend.repository;

import com.learnmore.backend.model.Doubt;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DoubtRepository extends JpaRepository<Doubt, Long> {
    List<Doubt> findByUserId(Long userId);
}
