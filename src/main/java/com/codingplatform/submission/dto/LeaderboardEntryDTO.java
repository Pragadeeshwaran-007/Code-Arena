package com.codingplatform.submission.dto;

public class LeaderboardEntryDTO {

    private final String username;
    private final Long acceptedSubmissions;
    private final Long totalSubmissions;

    public LeaderboardEntryDTO(String username, Long acceptedSubmissions, Long totalSubmissions) {
        this.username = username;
        this.acceptedSubmissions = acceptedSubmissions;
        this.totalSubmissions = totalSubmissions;
    }

    public String getUsername() {
        return username;
    }

    public Long getAcceptedSubmissions() {
        return acceptedSubmissions;
    }

    public Long getTotalSubmissions() {
        return totalSubmissions;
    }
}
