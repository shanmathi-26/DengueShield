package com.dengueshield.service;

import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.*;

@Service
@SuppressWarnings({"unchecked", "rawtypes"})
public class GeminiClientService {

    private static final Logger log = LoggerFactory.getLogger(GeminiClientService.class);
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${dengueshield.gemini.key:}")
    private String apiKey;

    @Value("${dengueshield.gemini.model:gemini-2.5-flash}")
    private String modelName;

    private static final List<String> KNOWN_MODELS = List.of(
        "gemini-2.5-flash",
        "gemini-2.5-pro"
    );

    private static final List<String> API_VERSIONS = List.of(
        "v1beta",
        "v1"
    );

    @PostConstruct
    public void init() {
        boolean configured = isKeyConfigured();
        log.info("GEMINI_API_KEY configured: {}", configured);
        log.info("Gemini API Model configured: {}", getModelName());
    }

    public String getCleanApiKey() {
        String keyToClean = apiKey;
        if (keyToClean == null || keyToClean.trim().isEmpty()) {
            keyToClean = System.getenv("GEMINI_API_KEY");
        }
        if (keyToClean == null || keyToClean.trim().isEmpty()) {
            keyToClean = System.getProperty("GEMINI_API_KEY");
        }
        if (keyToClean == null || keyToClean.trim().isEmpty()) {
            keyToClean = loadKeyFromDotEnv();
        }
        if (keyToClean == null) return "";
        String clean = keyToClean.trim();
        if ((clean.startsWith("\"") && clean.endsWith("\"")) || (clean.startsWith("'") && clean.endsWith("'"))) {
            clean = clean.substring(1, clean.length() - 1).trim();
        }
        return clean;
    }

    private String loadKeyFromDotEnv() {
        List<String> possiblePaths = List.of(
            ".env",
            "../.env",
            "../../.env",
            "../../../.env",
            "ai-prediction-service/.env",
            "backend-java/ai-prediction-service/.env"
        );
        for (String pathStr : possiblePaths) {
            try {
                java.io.File file = new java.io.File(pathStr);
                if (file.exists() && file.isFile()) {
                    try (java.io.BufferedReader reader = new java.io.BufferedReader(new java.io.FileReader(file))) {
                        String line;
                        while ((line = reader.readLine()) != null) {
                            line = line.trim();
                            if (line.startsWith("#") || !line.contains("=")) continue;
                            String[] parts = line.split("=", 2);
                            if ("GEMINI_API_KEY".equalsIgnoreCase(parts[0].trim())) {
                                String val = parts[1].trim();
                                if (!val.isEmpty()) return val;
                            }
                        }
                    }
                }
            } catch (Exception ignored) {}
        }
        return null;
    }

    public boolean isKeyConfigured() {
        return !getCleanApiKey().isEmpty();
    }

    public String getModelName() {
        String clean = (modelName != null && modelName.startsWith("models/")) ? modelName.substring(7) : modelName;
        if (clean == null || clean.trim().isEmpty()) {
            return "gemini-2.5-flash";
        }
        return clean.trim();
    }

    private List<String> getCandidateModels() {
        List<String> candidates = new ArrayList<>();
        String primary = getModelName();
        if (!primary.isEmpty()) {
            candidates.add(primary);
        }
        for (String m : KNOWN_MODELS) {
            if (!candidates.contains(m)) {
                candidates.add(m);
            }
        }
        return candidates;
    }

    private String getEndpointUrl(String model, String apiVersion) {
        String cleanModel = (model != null && model.startsWith("models/")) ? model.substring(7) : model;
        if (cleanModel == null || cleanModel.trim().isEmpty()) {
            cleanModel = "gemini-2.5-flash";
        }
        String ver = (apiVersion != null && !apiVersion.isBlank()) ? apiVersion : "v1beta";
        return String.format("https://generativelanguage.googleapis.com/%s/models/%s:generateContent?key=%s", ver, cleanModel, getCleanApiKey());
    }

    private String sanitizeErrorDetails(String details) {
        if (details == null) return "";
        String cleanKey = getCleanApiKey();
        if (!cleanKey.isEmpty()) {
            details = details.replace(cleanKey, "[REDACTED_KEY]");
        }
        if (apiKey != null && !apiKey.isEmpty()) {
            details = details.replace(apiKey, "[REDACTED_KEY]");
        }
        return details;
    }

    /**
     * Executes a text generation prompt.
     */
    public String generateText(String prompt) {
        if (!isKeyConfigured()) {
            log.error("Gemini API key is missing or empty.");
            throw new IllegalStateException("Gemini API Key is missing. Please set the GEMINI_API_KEY environment variable.");
        }

        List<String> candidates = getCandidateModels();
        HttpClientErrorException last404 = null;

        for (String candidateModel : candidates) {
            for (String version : API_VERSIONS) {
                log.info("Gemini API call initiated (generateText, model: {}, version: {})", candidateModel, version);
                String url = getEndpointUrl(candidateModel, version);

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);

                Map<String, Object> part = Map.of("text", prompt);
                Map<String, Object> content = Map.of("role", "user", "parts", List.of(part));
                Map<String, Object> requestBody = Map.of("contents", List.of(content));

                HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

                try {
                    ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);
                    log.info("Gemini API response received successfully (generateText, model: {}, version: {})", candidateModel, version);
                    return extractText(response.getBody());
                } catch (HttpClientErrorException e) {
                    if (e.getStatusCode() == HttpStatus.NOT_FOUND) {
                        log.warn("Gemini model {} endpoint ({}) returned 404, trying next option...", candidateModel, version);
                        last404 = e;
                        continue;
                    }
                    handleHttpError(e);
                    throw e;
                } catch (Exception e) {
                    log.error("Error communicating with Gemini API: {}", sanitizeErrorDetails(e.getMessage()), e);
                    throw new RuntimeException("Gemini service error: " + sanitizeErrorDetails(e.getMessage()), e);
                }
            }
        }

        if (last404 != null) {
            handleHttpError(last404);
            throw last404;
        }
        throw new RuntimeException("Gemini API call failed for all model candidates.");
    }

    /**
     * Executes a prompt and requests JSON structured output.
     */
    public Map<String, Object> generateJson(String prompt) {
        if (!isKeyConfigured()) {
            log.error("Gemini API key is not configured.");
            return Map.of("success", false, "message", "GEMINI_API_KEY environment variable is not configured.", "error_category", "MISSING_API_KEY");
        }

        List<String> candidates = getCandidateModels();
        HttpClientErrorException last404 = null;

        for (String candidateModel : candidates) {
            for (String version : API_VERSIONS) {
                log.info("Gemini API call initiated (generateJson, model: {}, version: {})", candidateModel, version);
                String url = getEndpointUrl(candidateModel, version);

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);

                Map<String, Object> part = Map.of("text", prompt);
                Map<String, Object> content = Map.of("role", "user", "parts", List.of(part));
                Map<String, Object> generationConfig = Map.of("responseMimeType", "application/json");
                Map<String, Object> requestBody = Map.of(
                    "contents", List.of(content),
                    "generationConfig", generationConfig
                );

                HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

                try {
                    ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);
                    log.info("Gemini API response received successfully (generateJson, model: {}, version: {})", candidateModel, version);
                    String rawText = extractText(response.getBody());
                    String cleanText = cleanJsonText(rawText);
                    Map<String, Object> parsedJson = objectMapper.readValue(cleanText, Map.class);
                    
                    Map<String, Object> mutableResult = new HashMap<>(parsedJson);
                    if (!mutableResult.containsKey("success")) {
                        mutableResult.put("success", true);
                    }
                    mutableResult.put("used_model", candidateModel);
                    return mutableResult;
                } catch (HttpClientErrorException e) {
                    if (e.getStatusCode() == HttpStatus.NOT_FOUND) {
                        log.warn("Gemini model {} ({}) returned 404 NOT_FOUND, attempting next option...", candidateModel, version);
                        last404 = e;
                        continue;
                    }
                    String category = classifyHttpClientError(e);
                    String safeBody = sanitizeErrorDetails(e.getResponseBodyAsString());
                    log.error("Gemini API call failed: category={}, status={}, details={}", category, e.getStatusCode(), safeBody);
                    return Map.of("success", false, "message", "Gemini API Client Error (" + category + "): " + safeBody, "error_category", category);
                } catch (HttpServerErrorException e) {
                    String safeBody = sanitizeErrorDetails(e.getResponseBodyAsString());
                    log.error("Gemini API call failed: category=SERVER_ERROR, status={}, details={}", e.getStatusCode(), safeBody);
                    return Map.of("success", false, "message", "Gemini API Server Error (5xx)", "error_category", "SERVER_ERROR");
                } catch (ResourceAccessException e) {
                    String safeMsg = sanitizeErrorDetails(e.getMessage());
                    log.error("Gemini API call failed: category=NETWORK_TIMEOUT - {}", safeMsg);
                    return Map.of("success", false, "message", "Gemini API Network/Timeout Error: " + safeMsg, "error_category", "NETWORK_ERROR");
                } catch (Exception e) {
                    String safeMsg = sanitizeErrorDetails(e.getMessage());
                    log.error("Gemini API call failed: category=UNEXPECTED_ERROR - {}", safeMsg, e);
                    return Map.of("success", false, "message", "Gemini API error: " + safeMsg, "error_category", "UNEXPECTED_ERROR");
                }
            }
        }

        if (last404 != null) {
            String category = classifyHttpClientError(last404);
            String safeBody = sanitizeErrorDetails(last404.getResponseBodyAsString());
            log.error("All Gemini model candidates returned 404: details={}", safeBody);
            return Map.of("success", false, "message", "Gemini API Client Error (MODEL_NOT_FOUND): " + safeBody, "error_category", category);
        }

        return Map.of("success", false, "message", "Gemini API error: no models available", "error_category", "MODEL_NOT_FOUND");
    }

    /**
     * Executes a vision prompt with image bytes.
     */
    public Map<String, Object> generateVisionJson(String prompt, byte[] imageBytes, String mimeType) {
        if (!isKeyConfigured()) {
            log.error("Gemini API key is not configured.");
            return Map.of("success", false, "message", "Gemini API key is not configured.");
        }

        List<String> candidates = getCandidateModels();
        HttpClientErrorException last404 = null;

        for (String candidateModel : candidates) {
            for (String version : API_VERSIONS) {
                String url = getEndpointUrl(candidateModel, version);

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);

                String base64Image = Base64.getEncoder().encodeToString(imageBytes);

                Map<String, Object> textPart = Map.of("text", prompt);
                Map<String, Object> imagePart = Map.of(
                    "inlineData", Map.of(
                        "mimeType", mimeType != null ? mimeType : "image/jpeg",
                        "data", base64Image
                    )
                );

                Map<String, Object> content = Map.of("role", "user", "parts", List.of(textPart, imagePart));
                Map<String, Object> generationConfig = Map.of("responseMimeType", "application/json");
                Map<String, Object> requestBody = Map.of(
                    "contents", List.of(content),
                    "generationConfig", generationConfig
                );

                HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

                try {
                    ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);
                    String rawText = extractText(response.getBody());
                    String cleanText = cleanJsonText(rawText);
                    Map<String, Object> parsedJson = objectMapper.readValue(cleanText, Map.class);
                    
                    Map<String, Object> mutableResult = new HashMap<>(parsedJson);
                    if (!mutableResult.containsKey("success")) {
                        mutableResult.put("success", true);
                    }
                    mutableResult.put("used_model", candidateModel);
                    return mutableResult;
                } catch (HttpClientErrorException e) {
                    if (e.getStatusCode() == HttpStatus.NOT_FOUND) {
                        last404 = e;
                        continue;
                    }
                    handleHttpError(e);
                    String safeBody = sanitizeErrorDetails(e.getResponseBodyAsString());
                    return Map.of("success", false, "message", "Gemini Vision Client Error: " + safeBody);
                } catch (Exception e) {
                    String safeMsg = sanitizeErrorDetails(e.getMessage());
                    log.error("Error performing vision check on Gemini: {}", safeMsg, e);
                    return Map.of("success", false, "message", "Gemini Vision error: " + safeMsg);
                }
            }
        }

        if (last404 != null) {
            String safeBody = sanitizeErrorDetails(last404.getResponseBodyAsString());
            return Map.of("success", false, "message", "Gemini Vision Client Error (MODEL_NOT_FOUND): " + safeBody);
        }

        return Map.of("success", false, "message", "Gemini Vision error: no models available");
    }

    private String extractText(Map<String, Object> body) {
        if (body == null) {
            throw new RuntimeException("Empty response body from Gemini API");
        }

        try {
            List<Map<String, Object>> candidates = (List<Map<String, Object>>) body.get("candidates");
            if (candidates == null || candidates.isEmpty()) {
                throw new RuntimeException("No response candidates returned by Gemini");
            }

            Map<String, Object> candidate = candidates.get(0);
            Map<String, Object> content = (Map<String, Object>) candidate.get("content");
            if (content == null) {
                throw new RuntimeException("Candidate content is missing");
            }

            List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
            if (parts == null || parts.isEmpty()) {
                throw new RuntimeException("Candidate parts are missing");
            }

            return (String) parts.get(0).get("text");
        } catch (Exception e) {
            log.error("Error parsing Gemini API response layout: {}", body, e);
            throw new RuntimeException("Failed to extract content text from Gemini response structure: " + e.getMessage());
        }
    }

    private String cleanJsonText(String text) {
        if (text == null) return "{}";
        text = text.trim();
        int start = text.indexOf("{");
        int end = text.lastIndexOf("}");
        if (start != -1 && end != -1 && start < end) {
            return text.substring(start, end + 1);
        }
        return text;
    }

    private void handleHttpError(HttpClientErrorException e) {
        String category = classifyHttpClientError(e);
        String safeBody = sanitizeErrorDetails(e.getResponseBodyAsString());
        log.error("Gemini HTTP client error (category: {}): {} - {}", category, e.getStatusCode(), safeBody);
    }

    private String classifyHttpClientError(HttpClientErrorException e) {
        if (e.getStatusCode() == HttpStatus.UNAUTHORIZED || e.getStatusCode() == HttpStatus.FORBIDDEN) {
            return "AUTH_FAILURE";
        } else if (e.getStatusCode() == HttpStatus.TOO_MANY_REQUESTS) {
            return "RATE_LIMIT";
        } else if (e.getStatusCode() == HttpStatus.NOT_FOUND) {
            return "MODEL_NOT_FOUND";
        } else if (e.getStatusCode() == HttpStatus.BAD_REQUEST) {
            return "INVALID_REQUEST";
        } else {
            return "CLIENT_ERROR_" + e.getStatusCode().value();
        }
    }
}
