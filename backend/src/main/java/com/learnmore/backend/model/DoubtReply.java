package com.learnmore.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "doubt_replies")
public class DoubtReply {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "doubt_id")
    private Doubt doubt;

    @ManyToOne
    @JoinColumn(name = "admin_id")
    private User admin;

    @Column(columnDefinition = "TEXT")
    private String reply;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Doubt getDoubt() { return doubt; }
    public void setDoubt(Doubt doubt) { this.doubt = doubt; }
    public User getAdmin() { return admin; }
    public void setAdmin(User admin) { this.admin = admin; }
    public String getReply() { return reply; }
    public void setReply(String reply) { this.reply = reply; }
}
