package com.learnmore.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "quiz_questions")
public class QuizQuestion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // quiz_id relationship removed — questions are stored standalone, shared across all users.

    @Column(columnDefinition = "TEXT")
    private String question;

    private String opt1;
    private String opt2;
    private String opt3;
    private String opt4;
    private String correct;

    @Column(columnDefinition = "TEXT")
    private String explanation;

    private String category;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getQuestion() { return question; }
    public void setQuestion(String question) { this.question = question; }

    public String getOpt1() { return opt1; }
    public void setOpt1(String opt1) { this.opt1 = opt1; }

    public String getOpt2() { return opt2; }
    public void setOpt2(String opt2) { this.opt2 = opt2; }

    public String getOpt3() { return opt3; }
    public void setOpt3(String opt3) { this.opt3 = opt3; }

    public String getOpt4() { return opt4; }
    public void setOpt4(String opt4) { this.opt4 = opt4; }

    public String getCorrect() { return correct; }
    public void setCorrect(String correct) { this.correct = correct; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
}
