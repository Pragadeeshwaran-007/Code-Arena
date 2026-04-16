package com.codingplatform.submission.dto;

import com.codingplatform.submission.entity.Verdict;

public class TestCaseResultDTO {
    private Long testCaseId;
    private Verdict verdict;
    private String input;
    private String expectedOutput;
    private String actualOutput;

    public TestCaseResultDTO() {
    }

    public TestCaseResultDTO(Long testCaseId, Verdict verdict, String input, String expectedOutput, String actualOutput) {
        this.testCaseId = testCaseId;
        this.verdict = verdict;
        this.input = input;
        this.expectedOutput = expectedOutput;
        this.actualOutput = actualOutput;
    }

    public Long getTestCaseId() {
        return testCaseId;
    }

    public void setTestCaseId(Long testCaseId) {
        this.testCaseId = testCaseId;
    }

    public Verdict getVerdict() {
        return verdict;
    }

    public void setVerdict(Verdict verdict) {
        this.verdict = verdict;
    }

    public String getInput() {
        return input;
    }

    public void setInput(String input) {
        this.input = input;
    }

    public String getExpectedOutput() {
        return expectedOutput;
    }

    public void setExpectedOutput(String expectedOutput) {
        this.expectedOutput = expectedOutput;
    }

    public String getActualOutput() {
        return actualOutput;
    }

    public void setActualOutput(String actualOutput) {
        this.actualOutput = actualOutput;
    }
}

