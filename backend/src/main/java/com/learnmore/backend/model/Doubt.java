package com.learnmore.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "doubts")
public class Doubt {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = true)
    private User user;

    // Store student email so we can filter doubts per student without needing a user FK
    @Column(name = "student_email")
    private String studentEmail;

    // Store student name for display
    @Column(name = "student_name")
    private String studentName;

    @ManyToOne
    @JoinColumn(name = "course_id", nullable = true)
    private Course course;

    @Column(columnDefinition = "TEXT")
    private String question;

    @Column(columnDefinition = "TEXT")
    private String reply;

    private String status = "Pending";

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getStudentEmail() { return studentEmail; }
    public void setStudentEmail(String studentEmail) { this.studentEmail = studentEmail; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public Course getCourse() { return course; }
    public void setCourse(Course course) { this.course = course; }
    public String getQuestion() { return question; }
    public void setQuestion(String question) { this.question = question; }
    public String getReply() { return reply; }
    public void setReply(String reply) { this.reply = reply; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
