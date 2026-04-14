package com.learnmore.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "student_placements")
public class StudentPlacement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name = "placement_id")
    private Placement placement;

    @Column(length = 50)
    private String batch;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public Placement getPlacement() { return placement; }
    public void setPlacement(Placement placement) { this.placement = placement; }
    public String getBatch() { return batch; }
    public void setBatch(String batch) { this.batch = batch; }
}
