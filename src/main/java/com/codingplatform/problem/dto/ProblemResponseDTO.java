package com.codingplatform.problem.dto;

import com.codingplatform.problem.entity.Difficulty;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class ProblemResponseDTO {
    private Long id;
    private String title;
    private String description;
    private Difficulty difficulty;
    private String tags;
    private LocalDateTime createdAt;
    private List<TestCaseResponseDTO> testCases = new ArrayList<>();

    public ProblemResponseDTO() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Difficulty getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(Difficulty difficulty) {
        this.difficulty = difficulty;
    }

    public String getTags() {
        return tags;
    }

    public void setTags(String tags) {
        this.tags = tags;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public List<TestCaseResponseDTO> getTestCases() {
        return testCases;
    }

    public void setTestCases(List<TestCaseResponseDTO> testCases) {
        this.testCases = testCases;
    }
}

