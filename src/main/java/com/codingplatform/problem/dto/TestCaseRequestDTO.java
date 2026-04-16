package com.codingplatform.problem.dto;

import jakarta.validation.constraints.NotBlank;

public class TestCaseRequestDTO {

    @NotBlank
    private String inputData;

    @NotBlank
    private String expectedOutput;

    private boolean isHidden;

    public TestCaseRequestDTO() {
    }

    public String getInputData() {
        return inputData;
    }

    public void setInputData(String inputData) {
        this.inputData = inputData;
    }

    public String getExpectedOutput() {
        return expectedOutput;
    }

    public void setExpectedOutput(String expectedOutput) {
        this.expectedOutput = expectedOutput;
    }

    public boolean isHidden() {
        return isHidden;
    }

    public void setHidden(boolean hidden) {
        isHidden = hidden;
    }
}

