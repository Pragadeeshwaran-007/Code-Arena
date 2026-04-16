package com.codingplatform.problem.controller;

import com.codingplatform.problem.dto.ProblemRequestDTO;
import com.codingplatform.problem.dto.ProblemResponseDTO;
import com.codingplatform.problem.dto.TestCaseRequestDTO;
import com.codingplatform.problem.dto.TestCaseResponseDTO;
import com.codingplatform.problem.service.ProblemService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class ProblemController {

    private final ProblemService problemService;

    public ProblemController(ProblemService problemService) {
        this.problemService = problemService;
    }

    @PostMapping("/api/admin/problems")
    public ResponseEntity<ProblemResponseDTO> createProblem(@Valid @RequestBody ProblemRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(problemService.createProblem(dto));
    }

    @PutMapping("/api/admin/problems/{id}")
    public ResponseEntity<ProblemResponseDTO> updateProblem(@PathVariable Long id, @Valid @RequestBody ProblemRequestDTO dto) {
        return ResponseEntity.ok(problemService.updateProblem(id, dto));
    }

    @DeleteMapping("/api/admin/problems/{id}")
    public ResponseEntity<Void> deleteProblem(@PathVariable Long id) {
        problemService.deleteProblem(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/api/admin/problems/{id}/testcases")
    public ResponseEntity<TestCaseResponseDTO> addTestCase(@PathVariable Long id, @Valid @RequestBody TestCaseRequestDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(problemService.addTestCase(id, dto));
    }

    @GetMapping("/api/problems")
    public ResponseEntity<List<ProblemResponseDTO>> getAllProblems() {
        return ResponseEntity.ok(problemService.getAllProblems());
    }

    @GetMapping("/api/problems/{id}")
    public ResponseEntity<ProblemResponseDTO> getProblemById(@PathVariable Long id) {
        return ResponseEntity.ok(problemService.getProblemById(id, isAdmin()));
    }

    private boolean isAdmin() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null) return false;
        return auth.getAuthorities().stream().anyMatch(a -> "ROLE_ADMIN".equals(a.getAuthority()));
    }
}

