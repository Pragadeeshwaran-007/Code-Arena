package com.codingplatform.problem.service;

import com.codingplatform.problem.dto.ProblemRequestDTO;
import com.codingplatform.problem.dto.ProblemResponseDTO;
import com.codingplatform.problem.dto.TestCaseRequestDTO;
import com.codingplatform.problem.dto.TestCaseResponseDTO;
import com.codingplatform.problem.entity.Problem;
import com.codingplatform.problem.entity.TestCase;
import com.codingplatform.problem.exception.ResourceNotFoundException;
import com.codingplatform.problem.repository.ProblemRepository;
import com.codingplatform.problem.repository.TestCaseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class ProblemService {

    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;

    public ProblemService(ProblemRepository problemRepository, TestCaseRepository testCaseRepository) {
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
    }

    @Transactional
    public ProblemResponseDTO createProblem(ProblemRequestDTO dto) {
        Problem p = new Problem();
        p.setTitle(dto.getTitle());
        p.setDescription(dto.getDescription());
        p.setDifficulty(dto.getDifficulty());
        p.setTags(dto.getTags());
        p = problemRepository.save(p);
        return toResponse(p, List.of());
    }

    @Transactional
    public ProblemResponseDTO updateProblem(Long id, ProblemRequestDTO dto) {
        Problem p = problemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Problem not found with id: " + id));
        p.setTitle(dto.getTitle());
        p.setDescription(dto.getDescription());
        p.setDifficulty(dto.getDifficulty());
        p.setTags(dto.getTags());
        p = problemRepository.save(p);
        List<TestCase> testCases = testCaseRepository.findByProblem(p);
        return toResponse(p, testCasesToResponses(testCases, true));
    }

    @Transactional
    public void deleteProblem(Long id) {
        Problem p = problemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Problem not found with id: " + id));
        List<TestCase> tcs = testCaseRepository.findByProblem(p);
        testCaseRepository.deleteAll(tcs);
        problemRepository.delete(p);
    }

    @Transactional(readOnly = true)
    public List<ProblemResponseDTO> getAllProblems() {
        List<Problem> problems = problemRepository.findAll();
        List<ProblemResponseDTO> out = new ArrayList<>();
        for (Problem p : problems) {
            out.add(toResponse(p, List.of()));
        }
        return out;
    }

    @Transactional(readOnly = true)
    public ProblemResponseDTO getProblemById(Long id, boolean isAdmin) {
        Problem p = problemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Problem not found with id: " + id));

        List<TestCase> tcs = isAdmin
                ? testCaseRepository.findByProblem(p)
                : testCaseRepository.findByProblemAndIsHidden(p, false);

        return toResponse(p, testCasesToResponses(tcs, isAdmin));
    }

    @Transactional
    public TestCaseResponseDTO addTestCase(Long problemId, TestCaseRequestDTO dto) {
        Problem p = problemRepository.findById(problemId)
                .orElseThrow(() -> new ResourceNotFoundException("Problem not found with id: " + problemId));

        TestCase tc = new TestCase();
        tc.setProblem(p);
        tc.setInputData(dto.getInputData());
        tc.setExpectedOutput(dto.getExpectedOutput());
        tc.setHidden(dto.isHidden());
        tc = testCaseRepository.save(tc);
        return toTestCaseResponse(tc, true);
    }

    private ProblemResponseDTO toResponse(Problem p, List<TestCaseResponseDTO> testCases) {
        ProblemResponseDTO dto = new ProblemResponseDTO();
        dto.setId(p.getId());
        dto.setTitle(p.getTitle());
        dto.setDescription(p.getDescription());
        dto.setDifficulty(p.getDifficulty());
        dto.setTags(p.getTags());
        dto.setCreatedAt(p.getCreatedAt());
        dto.setTestCases(testCases);
        return dto;
    }

    private List<TestCaseResponseDTO> testCasesToResponses(List<TestCase> testCases, boolean includeAllFields) {
        List<TestCaseResponseDTO> out = new ArrayList<>();
        for (TestCase tc : testCases) {
            out.add(toTestCaseResponse(tc, includeAllFields));
        }
        return out;
    }

    private TestCaseResponseDTO toTestCaseResponse(TestCase tc, boolean includeAllFields) {
        TestCaseResponseDTO dto = new TestCaseResponseDTO();
        dto.setId(tc.getId());
        dto.setHidden(tc.isHidden());
        if (includeAllFields) {
            dto.setInputData(tc.getInputData());
            dto.setExpectedOutput(tc.getExpectedOutput());
        }
        return dto;
    }
}

