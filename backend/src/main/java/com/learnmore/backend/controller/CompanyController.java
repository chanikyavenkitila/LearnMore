package com.learnmore.backend.controller;

import com.learnmore.backend.model.Company;
import com.learnmore.backend.model.CompanyQuestion;
import com.learnmore.backend.repository.CompanyRepository;
import com.learnmore.backend.repository.CompanyQuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/companies")
@CrossOrigin(origins = "*")
public class CompanyController {

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private CompanyQuestionRepository companyQuestionRepository;

    @GetMapping
    public List<Company> getAllCompanies() {
        return companyRepository.findAll();
    }

    @PostMapping
    public Company createCompany(@RequestBody Company company) {
        return companyRepository.save(company);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCompany(@PathVariable Long id) {
        if (!companyRepository.existsById(id)) return ResponseEntity.notFound().build();
        companyRepository.deleteById(id);
        return ResponseEntity.ok("Company deleted.");
    }

    @GetMapping("/questions")
    public List<CompanyQuestion> getAllQuestions() {
        return companyQuestionRepository.findAll();
    }

    @PostMapping("/questions")
    public CompanyQuestion createQuestion(@RequestBody CompanyQuestion question) {
        return companyQuestionRepository.save(question);
    }

    @DeleteMapping("/questions/{id}")
    public ResponseEntity<?> deleteQuestion(@PathVariable Long id) {
        if (!companyQuestionRepository.existsById(id)) return ResponseEntity.notFound().build();
        companyQuestionRepository.deleteById(id);
        return ResponseEntity.ok("Question deleted.");
    }
}
