package com.learnmore.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "placements")
public class Placement {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;

    @Column(name = "job_role", length = 100)
    private String jobRole;

    @Column(name = "package", length = 50)
    private String packageDetails; // 'package' is a Java keyword so we use 'packageDetails'

    @Column(length = 100)
    private String location;

    @Column(columnDefinition = "TEXT")
    private String requirement;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Company getCompany() { return company; }
    public void setCompany(Company company) { this.company = company; }
    public String getJobRole() { return jobRole; }
    public void setJobRole(String jobRole) { this.jobRole = jobRole; }
    public String getPackageDetails() { return packageDetails; }
    public void setPackageDetails(String packageDetails) { this.packageDetails = packageDetails; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getRequirement() { return requirement; }
    public void setRequirement(String requirement) { this.requirement = requirement; }
}
