package com.codingplatform.submission.repository;

import com.codingplatform.auth.entity.User;
import com.codingplatform.problem.entity.Problem;
import com.codingplatform.submission.dto.LeaderboardEntryDTO;
import com.codingplatform.submission.entity.Submission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    List<Submission> findByUser(User user);
    List<Submission> findByUserAndProblem(User user, Problem problem);

    @Query("""
            SELECT new com.codingplatform.submission.dto.LeaderboardEntryDTO(
                s.user.username,
                SUM(CASE WHEN s.verdict = com.codingplatform.submission.entity.Verdict.ACCEPTED THEN 1 ELSE 0 END),
                COUNT(s)
            )
            FROM Submission s
            GROUP BY s.user.id, s.user.username
            ORDER BY SUM(CASE WHEN s.verdict = com.codingplatform.submission.entity.Verdict.ACCEPTED THEN 1 ELSE 0 END) DESC,
                     COUNT(s) ASC,
                     s.user.username ASC
            """)
    List<LeaderboardEntryDTO> getLeaderboard();
}

