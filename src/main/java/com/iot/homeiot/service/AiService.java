package com.iot.homeiot.service;

import com.iot.homeiot.client.SiliconFlowClient;
import com.iot.homeiot.dto.EnvironmentAnalysisDto;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class AiService {
    private final SiliconFlowClient siliconFlowClient;

    public AiService(SiliconFlowClient siliconFlowClient) {
        this.siliconFlowClient = siliconFlowClient;
    }

    public String chat(String prompt) {
        //调用大模型，获取返回的json
        Map<String, Object> response = siliconFlowClient.chat(prompt);

        //从返回结果中获取choices
        List<?> choices = (List<?>)response.get("choices");

        //获取第一个回答
        Map<?,?> choice = (Map<?,?>)choices.get(0);

        //获取message
        Map<?,?> message =(Map<?,?>)choice.get("message");

        //获取ai真正生成的文本
        return (String) message.get("content");
    }

    public String environmentAnalysis(EnvironmentAnalysisDto  environmentAnalysisDto) {
        Double indoorHumidity = environmentAnalysisDto.getIndoorHumidity();
        Double indoorTemperature = environmentAnalysisDto.getIndoorTemperature();
        Double outdoorHumidity = environmentAnalysisDto.getOutdoorHumidity();
        Double outdoorTemperature = environmentAnalysisDto.getOutdoorTemperature();

        String indoorTempText = indoorTemperature == null ? "暂无数据" :indoorTemperature.toString();
        String indoorHumText = indoorHumidity == null ? "暂无数据" :indoorHumidity.toString();
        String outdoorTempText = outdoorTemperature == null ? "暂无数据" :outdoorTemperature.toString();
        String outdoorHumText = outdoorHumidity == null ? "暂无数据" :outdoorHumidity.toString();


        String prompt = """
                你是一名专业、友好的 HomeIoT 智能家居环境分析助手。
                
                你的任务是根据用户提供的室内外环境数据，
                分析当前家庭环境，并给出合理、实用的改善建议。
                
                室内温度：%s℃
                室内湿度：%s%%
                室外温度：%s℃
                室外湿度：%s%%
                
                【回答要求】
                1. 首先概括当前室内环境状况。
                2. 分析室内外温度和湿度的差异。
                3. 结合实际数据给出具体改善建议。
                4. 使用自然、友好的中文，避免过度使用专业术语。
                5. 不要简单重复数据，要解释数据代表什么。
                6. 对于缺失的数据，明确说明暂无数据，不得自行编造。
                7. 不要仅凭温湿度数据推断火灾、燃气泄漏等危险。
                8. 称呼我为主人。
                """.formatted(
                indoorTemperature,
                indoorHumidity,
                outdoorTemperature,
                outdoorHumidity
        );
        return chat(prompt);
    }
}
