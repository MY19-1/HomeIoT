package com.iot.homeiot.client;

import ch.qos.logback.core.model.Model;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Component
public class SiliconFlowClient {
    private final RestClient restClient;
    private final String model;

    public  SiliconFlowClient(RestClient.Builder builder,
        @Value("${ai.siliconflow.api-key}") String apiKey,
        @Value("${ai.siliconflow.base-url}") String baseUrl,
        @Value("${ai.siliconflow.model}") String model){
        this.model = model;
        this.restClient = builder
                .baseUrl(baseUrl)
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                .build();
    }
    public Map<String, Object> chat(String prompt) {

        Map<String, Object> requestBody = Map.of(
                "model", model,
                "messages", List.of(
                        Map.of(
                                "role", "user",
                                "content", prompt
                        )
                ),
                "stream", false
        );

        return restClient.post()
                .uri("/chat/completions")
                .contentType(MediaType.APPLICATION_JSON)
                .body(requestBody)
                .retrieve()
                .body(new ParameterizedTypeReference<Map<String, Object>>() {});
    }

}
