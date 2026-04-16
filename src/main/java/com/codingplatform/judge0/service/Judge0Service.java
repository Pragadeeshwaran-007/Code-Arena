package com.codingplatform.judge0.service;

import com.codingplatform.submission.entity.Verdict;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.Duration;
import java.util.Locale;
import java.util.Map;

@Service
public class Judge0Service {

    private static final Map<String, Integer> LANGUAGE_IDS = Map.of(
            "java", 62,
            "python", 71,
            "cpp", 54
    );

    private final WebClient webClient;

    public Judge0Service(
            WebClient.Builder webClientBuilder,
            @Value("${judge0.api.url}") String judge0ApiUrl,
            @Value("${judge0.api.key}") String judge0ApiKey
    ) {
        this.webClient = webClientBuilder
                .baseUrl(judge0ApiUrl)
                .defaultHeader(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
                .defaultHeader("X-RapidAPI-Key", judge0ApiKey)
                .defaultHeader("X-RapidAPI-Host", "judge0-ce.p.rapidapi.com")
                .build();
    }

    public String executeCode(String code, String language, String stdin) {
        return executeInternal(code, language, stdin).stdout;
    }

    public Verdict getVerdict(int statusId) {
        if (statusId == 3) return Verdict.ACCEPTED;
        if (statusId == 4) return Verdict.WRONG_ANSWER;
        if (statusId == 5) return Verdict.TIME_LIMIT_EXCEEDED;
        if (statusId == 6) return Verdict.COMPILATION_ERROR;
        return Verdict.RUNTIME_ERROR;
    }

    public ExecutionResult executeAndGetResult(String code, String language, String stdin) {
        return executeInternal(code, language, stdin);
    }

    private ExecutionResult executeInternal(String code, String language, String stdin) {
        int languageId = resolveLanguageId(language);

        CreateSubmissionResponse created = webClient.post()
                .uri(uriBuilder -> uriBuilder
                        .path("/submissions")
                        .queryParam("base64_encoded", "false")
                        .queryParam("wait", "true")
                        .build())
                .bodyValue(new CreateSubmissionRequest(code, languageId, stdin))
                .retrieve()
                .bodyToMono(CreateSubmissionResponse.class)
                .block(Duration.ofSeconds(10));

        if (created == null || created.token == null || created.token.isBlank()) {
            return new ExecutionResult("", 13);
        }

        long start = System.currentTimeMillis();
        SubmissionDetails details = null;
        while (System.currentTimeMillis() - start < 10_000) {
            details = webClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/submissions/{token}")
                            .queryParam("base64_encoded", "false")
                            .build(created.token))
                    .retrieve()
                    .bodyToMono(SubmissionDetails.class)
                    .block(Duration.ofSeconds(10));

            int statusId = details != null && details.status != null ? details.status.id : 1;
            if (statusId > 2) {
                break;
            }

            try {
                Thread.sleep(500);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                break;
            }
        }

        int statusId = details != null && details.status != null ? details.status.id : 13;
        String stdout = details != null ? nullToEmpty(details.stdout) : "";
        String stderr = details != null ? nullToEmpty(details.stderr) : "";
        String compileOutput = details != null ? nullToEmpty(details.compile_output) : "";
        String message = details != null ? nullToEmpty(details.message) : "";

        String output = stdout;
        if (output.isBlank()) {
            if (!compileOutput.isBlank()) output = compileOutput;
            else if (!stderr.isBlank()) output = stderr;
            else if (!message.isBlank()) output = message;
        }

        return new ExecutionResult(output, statusId);
    }

    private int resolveLanguageId(String language) {
        if (language == null) return 62;
        String key = language.trim().toLowerCase(Locale.ROOT);
        Integer id = LANGUAGE_IDS.get(key);
        if (id != null) return id;
        if (key.equals("c++") || key.equals("cplusplus") || key.equals("g++")) return 54;
        if (key.startsWith("py")) return 71;
        if (key.startsWith("java")) return 62;
        return 62;
    }

    private String nullToEmpty(String v) {
        return v == null ? "" : v;
    }

    private static final class CreateSubmissionRequest {
        public final String source_code;
        public final int language_id;
        public final String stdin;

        private CreateSubmissionRequest(String sourceCode, int languageId, String stdin) {
            this.source_code = sourceCode;
            this.language_id = languageId;
            this.stdin = stdin == null ? "" : stdin;
        }
    }

    private static final class CreateSubmissionResponse {
        public String token;
        public Status status;
    }

    private static final class SubmissionDetails {
        public Status status;
        public String stdout;
        public String stderr;
        public String compile_output;
        public String message;
    }

    private static final class Status {
        public int id;
        public String description;
    }

    public static final class ExecutionResult {
        private final String stdout;
        private final int statusId;

        public ExecutionResult(String stdout, int statusId) {
            this.stdout = stdout == null ? "" : stdout;
            this.statusId = statusId;
        }

        public String getStdout() {
            return stdout;
        }

        public int getStatusId() {
            return statusId;
        }
    }
}

