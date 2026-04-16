package com.codingplatform.problem.repository;

import com.codingplatform.problem.entity.Problem;
import com.codingplatform.problem.entity.TestCase;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TestCaseRepository extends JpaRepository<TestCase, Long> {
    List<TestCase> findByProblem(Problem problem);
    List<TestCase> findByProblemAndIsHidden(Problem problem, boolean isHidden);
}

