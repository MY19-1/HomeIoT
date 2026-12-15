package com.iot.homeiot.controller;

import com.iot.homeiot.client.SiliconFlowClient;
import com.iot.homeiot.dto.EnvironmentAnalysisDto;
import com.iot.homeiot.service.AiService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/ai")
public class AiController {
    private final AiService aiService;

    public AiController(AiService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/chat")
    public Map<String,String> chat(@RequestBody Map<String,String> request){
        String prompt = request.get("prompt");
        String answer = aiService.chat(prompt);
        //把用户的问题传给aiservice，进一步去调用我的大模型返回结果

        return Map.of("answer",answer);
    }

    @PostMapping("/analyze-environment")
    public Map<String,String> environmentAnalysis(@RequestBody EnvironmentAnalysisDto request){
        String answer = aiService.environmentAnalysis(request);
        return Map.of("answer",answer);
    }
}
