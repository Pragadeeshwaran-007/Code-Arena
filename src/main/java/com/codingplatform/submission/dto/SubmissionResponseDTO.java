package com.codingplatform.submission.dto;

import com.codingplatform.submission.entity.Verdict;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class SubmissionResponseDTO {
    private Long id;
    private Long problemId;
    private String problemTitle;
    private String username;
    private String language;
    private Verdict verdict;
    private LocalDateTime submittedAt;
    private List<TestCaseResultDTO> testCaseResults = new ArrayList<>();

    public SubmissionResponseDTO() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getProblemId() {
        return problemId;
    }

    public void setProblemId(Long problemId) {
        this.problemId = problemId;
    }

    public String getProblemTitle() {
        return problemTitle;
    }

    public void setProblemTitle(String problemTitle) {
        this.problemTitle = problemTitle;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public Verdict getVerdict() {
        return verdict;
    }

    public void setVerdict(Verdict verdict) {
        this.verdict = verdict;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }

    public List<TestCaseResultDTO> getTestCaseResults() {
        return testCaseResults;
    }

    public void setTestCaseResults(List<TestCaseResultDTO> testCaseResults) {
        this.testCaseResults = testCaseResults;
    }
}

