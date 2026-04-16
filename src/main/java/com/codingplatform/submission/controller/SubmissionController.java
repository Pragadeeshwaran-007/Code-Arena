package com.codingplatform.submission.controller;

import com.codingplatform.submission.dto.SubmissionRequestDTO;
import com.codingplatform.submission.dto.SubmissionResponseDTO;
import com.codingplatform.submission.dto.LeaderboardEntryDTO;
import com.codingplatform.submission.service.SubmissionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class SubmissionController {

    private final SubmissionService submissionService;

    public SubmissionController(SubmissionService submissionService) {
        this.submissionService = submissionService;
    }

    @PostMapping("/api/submissions/run")
    public ResponseEntity<SubmissionResponseDTO> runSubmission(@Valid @RequestBody SubmissionRequestDTO dto) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        SubmissionResponseDTO response = submissionService.runSubmission(dto, username);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/api/submissions/mine")
    public ResponseEntity<List<SubmissionResponseDTO>> getMySubmissions() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(submissionService.getMySubmissions(username));
    }

    @GetMapping("/api/admin/submissions/all")
    public ResponseEntity<List<SubmissionResponseDTO>> getAllSubmissions() {
        return ResponseEntity.ok(submissionService.getAllSubmissions());
    }

    @GetMapping("/api/leaderboard")
    public ResponseEntity<List<LeaderboardEntryDTO>> getLeaderboard() {
        return ResponseEntity.ok(submissionService.getLeaderboard());
    }
}

