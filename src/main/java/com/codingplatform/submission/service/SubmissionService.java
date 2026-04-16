package com.codingplatform.submission.service;

import com.codingplatform.auth.entity.User;
import com.codingplatform.auth.repository.UserRepository;
import com.codingplatform.judge0.service.Judge0Service;
import com.codingplatform.problem.entity.Problem;
import com.codingplatform.problem.entity.TestCase;
import com.codingplatform.problem.exception.ResourceNotFoundException;
import com.codingplatform.problem.repository.ProblemRepository;
import com.codingplatform.problem.repository.TestCaseRepository;
import com.codingplatform.submission.dto.SubmissionRequestDTO;
import com.codingplatform.submission.dto.SubmissionResponseDTO;
import com.codingplatform.submission.dto.TestCaseResultDTO;
import com.codingplatform.submission.dto.LeaderboardEntryDTO;
import com.codingplatform.submission.entity.Submission;
import com.codingplatform.submission.entity.Verdict;
import com.codingplatform.submission.repository.SubmissionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class SubmissionService {

    private final SubmissionRepository submissionRepository;
    private final UserRepository userRepository;
    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;
    private final Judge0Service judge0Service;

    public SubmissionService(
            SubmissionRepository submissionRepository,
            UserRepository userRepository,
            ProblemRepository problemRepository,
            TestCaseRepository testCaseRepository,
            Judge0Service judge0Service
    ) {
        this.submissionRepository = submissionRepository;
        this.userRepository = userRepository;
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
        this.judge0Service = judge0Service;
    }

    @Transactional
    public SubmissionResponseDTO runSubmission(SubmissionRequestDTO dto, String username) {
        Problem problem = problemRepository.findById(dto.getProblemId())
                .orElseThrow(() -> new ResourceNotFoundException("Problem not found with id: " + dto.getProblemId()));

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));

        List<TestCase> testCases = testCaseRepository.findByProblem(problem);

        Verdict overall = Verdict.ACCEPTED;
        List<TestCaseResultDTO> results = new ArrayList<>();

        for (TestCase tc : testCases) {
            Judge0Service.ExecutionResult exec = judge0Service.executeAndGetResult(dto.getCode(), dto.getLanguage(), tc.getInputData());
            Verdict verdictFromStatus = judge0Service.getVerdict(exec.getStatusId());

            String actual = exec.getStdout() == null ? "" : exec.getStdout();
            String expected = tc.getExpectedOutput() == null ? "" : tc.getExpectedOutput();

            Verdict testVerdict;
            if (verdictFromStatus != Verdict.ACCEPTED) {
                testVerdict = verdictFromStatus;
            } else {
                String normalizedActual = actual.trim();
                String normalizedExpected = expected.trim();
                testVerdict = normalizedActual.equals(normalizedExpected) ? Verdict.ACCEPTED : Verdict.WRONG_ANSWER;
            }

            String input = tc.isHidden() ? null : tc.getInputData();
            String expectedOut = tc.isHidden() ? null : tc.getExpectedOutput();

            results.add(new TestCaseResultDTO(
                    tc.getId(),
                    testVerdict,
                    input,
                    expectedOut,
                    actual
            ));

            if (overall == Verdict.ACCEPTED && testVerdict != Verdict.ACCEPTED) {
                overall = testVerdict;
            }
        }

        Submission submission = new Submission();
        submission.setUser(user);
        submission.setProblem(problem);
        submission.setLanguage(dto.getLanguage());
        submission.setCode(dto.getCode());
        submission.setVerdict(overall);
        submission = submissionRepository.save(submission);

        SubmissionResponseDTO response = toResponse(submission);
        response.setTestCaseResults(results);
        return response;
    }

    @Transactional(readOnly = true)
    public List<SubmissionResponseDTO> getMySubmissions(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with username: " + username));

        List<Submission> submissions = submissionRepository.findByUser(user);
        List<SubmissionResponseDTO> out = new ArrayList<>();
        for (Submission s : submissions) {
            out.add(toResponse(s));
        }
        return out;
    }

    @Transactional(readOnly = true)
    public List<SubmissionResponseDTO> getAllSubmissions() {
        List<Submission> submissions = submissionRepository.findAll();
        List<SubmissionResponseDTO> out = new ArrayList<>();
        for (Submission s : submissions) {
            out.add(toResponse(s));
        }
        return out;
    }

    @Transactional(readOnly = true)
    public List<LeaderboardEntryDTO> getLeaderboard() {
        return submissionRepository.getLeaderboard();
    }

    private SubmissionResponseDTO toResponse(Submission submission) {
        SubmissionResponseDTO dto = new SubmissionResponseDTO();
        dto.setId(submission.getId());
        dto.setLanguage(submission.getLanguage());
        dto.setVerdict(submission.getVerdict());
        dto.setSubmittedAt(submission.getSubmittedAt());

        Problem problem = submission.getProblem();
        if (problem != null) {
            dto.setProblemId(problem.getId());
            dto.setProblemTitle(problem.getTitle());
        }

        User user = submission.getUser();
        if (user != null) {
            dto.setUsername(user.getUsername());
        }
        return dto;
    }
}

