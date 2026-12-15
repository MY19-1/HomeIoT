const API_URL = "/device/data";
const WEATHER_API_URL = "/weather/current";
const AI_CHAT_API_URL = "/ai/chat";
const AI_ANALYSIS_API_URL = "/ai/analyze-environment";

// =====================================
// 获取页面元素
// =====================================

const elements = {
    deviceId: document.getElementById("deviceId"),
    sequence: document.getElementById("sequence"),
    uptime: document.getElementById("uptime"),

    temperature: document.getElementById("temperature"),
    humidity: document.getElementById("humidity"),
    lightRaw: document.getElementById("lightRaw"),
    lightDigital: document.getElementById("lightDigital"),
    pir: document.getElementById("pir"),

    updateTime: document.getElementById("updateTime"),
    deviceStatus: document.getElementById("deviceStatus"),
    statusDot: document.getElementById("statusDot"),

    // 室内环境
    indoorTemperature: document.getElementById("indoorTemperature"),
    indoorHumidity: document.getElementById("indoorHumidity"),
    indoorLight: document.getElementById("indoorLight"),
    indoorPir: document.getElementById("indoorPir"),

    // 室外天气
    weatherCity: document.getElementById("weatherCity"),
    searchWeather: document.getElementById("searchWeather"),
    outdoorTemperature: document.getElementById("outdoorTemperature"),
    outdoorHumidity: document.getElementById("outdoorHumidity"),
    outdoorApparentTemperature:
        document.getElementById("outdoorApparentTemperature"),
    outdoorWindSpeed: document.getElementById("outdoorWindSpeed"),
    outdoorWeatherDescription:
        document.getElementById("outdoorWeatherDescription"),
    weatherUpdateTime: document.getElementById("weatherUpdateTime"),

    // 环境差异
    temperatureDifference:
        document.getElementById("temperatureDifference"),
    humidityDifference:
        document.getElementById("humidityDifference"),
    temperatureDifferenceText:
        document.getElementById("temperatureDifferenceText"),
    humidityDifferenceText:
        document.getElementById("humidityDifferenceText"),
    differenceStatus: document.getElementById("differenceStatus"),

    // AI 环境分析
    analyzeEnvironment:
        document.getElementById("analyzeEnvironment"),
    analysisResult: document.getElementById("analysisResult")
};


// =====================================
// AI 对话页面元素
// =====================================

const aiChatInput = document.getElementById("aiChatInput");
const sendAiMessageButton = document.getElementById("sendAiMessage");
const aiChatMessages = document.getElementById("aiChatMessages");


// =====================================
// 保存最新的室内外数据
// =====================================

let indoorData = {
    temperature: null,
    humidity: null
};

let outdoorData = {
    temperature: null,
    humidity: null
};

// 防止设备数据请求重叠
let deviceRequesting = false;


// =====================================
// 通用工具方法
// =====================================

// 数字格式化
function formatNumber(value, digits = 1) {
    if (
        value === null ||
        value === undefined ||
        value === "" ||
        !Number.isFinite(Number(value))
    ) {
        return "--";
    }

    return Number(value).toFixed(digits);
}


// 判断数据是否有效
function isValidNumber(value) {
    return value !== null &&
        value !== undefined &&
        value !== "" &&
        Number.isFinite(Number(value));
}


// 设置页面文本
function setText(element, value) {
    if (element) {
        element.textContent = value;
    }
}


// 获取天气代码对应的天气描述
function getWeatherDescription(code) {
    const descriptions = {
        0: "晴朗",
        1: "大致晴朗",
        2: "局部多云",
        3: "阴天",
        45: "有雾",
        48: "雾凇",
        51: "小毛毛雨",
        53: "中等毛毛雨",
        55: "强毛毛雨",
        56: "冻毛毛雨",
        57: "强冻毛毛雨",
        61: "小雨",
        63: "中雨",
        65: "大雨",
        66: "冻雨",
        67: "强冻雨",
        71: "小雪",
        73: "中雪",
        75: "大雪",
        77: "雪粒",
        80: "阵雨",
        81: "中等阵雨",
        82: "强阵雨",
        85: "阵雪",
        86: "强阵雪",
        95: "雷暴",
        96: "雷暴伴有冰雹",
        99: "强雷暴伴有冰雹"
    };

    return descriptions[code] ?? "未知天气";
}


// =====================================
// 更新室内外环境差异
// =====================================

function updateEnvironmentDifference() {

    const indoorTemp = indoorData.temperature;
    const outdoorTemp = outdoorData.temperature;

    const indoorHum = indoorData.humidity;
    const outdoorHum = outdoorData.humidity;


    // 温度差：室内温度 - 室外温度
    if (
        isValidNumber(indoorTemp) &&
        isValidNumber(outdoorTemp)
    ) {

        const difference =
            Number(indoorTemp) - Number(outdoorTemp);

        setText(
            elements.temperatureDifference,
            `${difference > 0 ? "+" : ""}${formatNumber(difference)}°C`
        );

        if (difference > 0) {
            setText(
                elements.temperatureDifferenceText,
                "室内温度高于室外"
            );
        } else if (difference < 0) {
            setText(
                elements.temperatureDifferenceText,
                "室内温度低于室外"
            );
        } else {
            setText(
                elements.temperatureDifferenceText,
                "室内外温度相同"
            );
        }

    } else {

        setText(elements.temperatureDifference, "--°C");
        setText(
            elements.temperatureDifferenceText,
            "等待完整数据"
        );
    }


    // 湿度差：室内湿度 - 室外湿度
    if (
        isValidNumber(indoorHum) &&
        isValidNumber(outdoorHum)
    ) {

        const difference =
            Number(indoorHum) - Number(outdoorHum);

        setText(
            elements.humidityDifference,
            `${difference > 0 ? "+" : ""}${formatNumber(difference)}%`
        );

        if (difference > 0) {
            setText(
                elements.humidityDifferenceText,
                "室内湿度高于室外"
            );
        } else if (difference < 0) {
            setText(
                elements.humidityDifferenceText,
                "室内湿度低于室外"
            );
        } else {
            setText(
                elements.humidityDifferenceText,
                "室内外湿度相同"
            );
        }

    } else {

        setText(elements.humidityDifference, "--%");
        setText(
            elements.humidityDifferenceText,
            "等待完整数据"
        );
    }


    // 更新整体状态
    const allDataAvailable =
        isValidNumber(indoorTemp) &&
        isValidNumber(outdoorTemp) &&
        isValidNumber(indoorHum) &&
        isValidNumber(outdoorHum);

    setText(
        elements.differenceStatus,
        allDataAvailable ? "数据已同步" : "等待数据"
    );
}


// =====================================
// 清空室内设备数据
// =====================================

function clearDeviceData() {

    indoorData.temperature = null;
    indoorData.humidity = null;

    setText(elements.deviceId, "--");
    setText(elements.sequence, "--");
    setText(elements.uptime, "--");

    setText(elements.temperature, "--");
    setText(elements.humidity, "--");
    setText(elements.lightRaw, "--");
    setText(elements.lightDigital, "--");
    setText(elements.pir, "--");

    setText(elements.indoorTemperature, "--");
    setText(elements.indoorHumidity, "--%");
    setText(elements.indoorLight, "--");
    setText(elements.indoorPir, "--");

    updateEnvironmentDifference();
}


// =====================================
// 获取设备数据
// =====================================

async function fetchDeviceData() {

    // 上一次请求还没有完成，就不重复发送
    if (deviceRequesting) {
        return;
    }

    deviceRequesting = true;

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("HTTP 请求失败：" + response.status);
        }

        const result = await response.json();

        const deviceData = result.data;


        // 更新设备状态
        const isOnline =
            result.online === "在线" ||
            result.online === true;

        setText(
            elements.deviceStatus,
            typeof result.online === "string"
                ? result.online
                : isOnline ? "在线" : "离线"
        );

        if (elements.statusDot) {
            elements.statusDot.className =
                isOnline
                    ? "status-dot online"
                    : "status-dot offline";
        }


        // 更新最后上报时间
        setText(
            elements.updateTime,
            result.lastUpdateTime
                ? new Date(result.lastUpdateTime).toLocaleString()
                : "--"
        );


        // 如果设备还没有上传过数据
        if (!deviceData) {
            clearDeviceData();
            return;
        }


        // 更新设备基本信息
        setText(elements.deviceId, deviceData.device ?? "--");
        setText(elements.sequence, deviceData.seq ?? "--");
        setText(elements.uptime, deviceData.uptime ?? "--");


        // 更新原有传感器数据
        setText(elements.temperature, deviceData.temp ?? "--");
        setText(elements.humidity, deviceData.hum ?? "--");
        setText(elements.lightRaw, deviceData.raw ?? "--");


        // 光敏数字状态
        const lightDigital = Number(deviceData.lightDigital);

        setText(
            elements.lightDigital,
            lightDigital === 1
                ? "有光"
                : lightDigital === 0
                    ? "无光"
                    : "--"
        );


        // 人体红外状态
        const pir = Number(deviceData.pir);

        setText(
            elements.pir,
            pir === 1
                ? "检测到人体"
                : pir === 0
                    ? "未检测到人体"
                    : "--"
        );


        // 保存室内环境数据
        indoorData.temperature = deviceData.temp;
        indoorData.humidity = deviceData.hum;


        // 更新室内环境卡片
        setText(
            elements.indoorTemperature,
            isValidNumber(deviceData.temp)
                ? formatNumber(deviceData.temp)
                : "--"
        );

        setText(
            elements.indoorHumidity,
            isValidNumber(deviceData.hum)
                ? `${formatNumber(deviceData.hum)}%`
                : "--%"
        );

        setText(
            elements.indoorLight,
            deviceData.raw ?? "--"
        );

        setText(
            elements.indoorPir,
            pir === 1
                ? "检测到人体"
                : pir === 0
                    ? "未检测到人体"
                    : "--"
        );


        // 更新室内外环境差异
        updateEnvironmentDifference();

    } catch (error) {

        console.error("获取设备数据失败：", error);

        setText(
            elements.deviceStatus,
            "服务器连接失败"
        );

        if (elements.statusDot) {
            elements.statusDot.className = "status-dot offline";
        }

    } finally {

        deviceRequesting = false;
    }
}


// =====================================
// 查询指定城市的天气
// =====================================

async function fetchWeather() {

    const city = elements.weatherCity?.value.trim();

    if (!city) {
        setText(
            elements.outdoorWeatherDescription,
            "请输入城市名称"
        );
        return;
    }

    if (elements.searchWeather) {
        elements.searchWeather.disabled = true;
        elements.searchWeather.textContent = "查询中...";
    }

    try {

        const response = await fetch(
            `${WEATHER_API_URL}?city=${encodeURIComponent(city)}`
        );

        if (!response.ok) {
            throw new Error("天气请求失败：" + response.status);
        }

        const result = await response.json();

        const current = result.current;

        if (!current) {
            throw new Error("天气数据格式异常");
        }


        // 保存室外天气数据
        outdoorData.temperature = current.temperature_2m;
        outdoorData.humidity = current.relative_humidity_2m;


        // 更新室外天气卡片
        setText(
            elements.outdoorTemperature,
            formatNumber(current.temperature_2m)
        );

        setText(
            elements.outdoorHumidity,
            isValidNumber(current.relative_humidity_2m)
                ? `${formatNumber(current.relative_humidity_2m, 0)}%`
                : "--%"
        );

        setText(
            elements.outdoorApparentTemperature,
            isValidNumber(current.apparent_temperature)
                ? `${formatNumber(current.apparent_temperature)}°C`
                : "--°C"
        );

        setText(
            elements.outdoorWindSpeed,
            isValidNumber(current.wind_speed_10m)
                ? `${formatNumber(current.wind_speed_10m)} km/h`
                : "-- km/h"
        );

        setText(
            elements.outdoorWeatherDescription,
            getWeatherDescription(current.weather_code)
        );

        setText(
            elements.weatherUpdateTime,
            `天气数据时间：${current.time ?? "未知"}`
        );


        // 更新室内外环境差异
        updateEnvironmentDifference();

    } catch (error) {

        console.error("获取天气数据失败：", error);

        setText(
            elements.outdoorWeatherDescription,
            "天气获取失败，请检查城市名称或稍后重试"
        );

        outdoorData.temperature = null;
        outdoorData.humidity = null;

        setText(elements.outdoorTemperature, "--");
        setText(elements.outdoorHumidity, "--%");
        setText(elements.outdoorApparentTemperature, "--°C");
        setText(elements.outdoorWindSpeed, "-- km/h");
        setText(elements.weatherUpdateTime, "天气数据暂不可用");

        updateEnvironmentDifference();

    } finally {

        if (elements.searchWeather) {
            elements.searchWeather.disabled = false;
            elements.searchWeather.textContent = "查询天气";
        }
    }
}


// =====================================
// AI Markdown 内容渲染
// =====================================

function renderAiContent(element, content, role = "assistant") {

    if (!element) {
        return;
    }

    // 用户消息直接作为文本显示
    if (role === "user") {
        element.textContent = content;
        return;
    }

    // 检查 Markdown 和安全过滤库是否正常加载
    if (
        typeof marked === "undefined" ||
        typeof DOMPurify === "undefined"
    ) {
        element.textContent = content;
        console.error("Markdown 或 DOMPurify 库加载失败");
        return;
    }

    // Markdown 转 HTML，再进行安全过滤
    const html = marked.parse(content);

    element.innerHTML = DOMPurify.sanitize(html);
}


// =====================================
// AI 环境分析
// =====================================

async function analyzeEnvironment() {

    console.log("HomeIoT：环境分析按钮已触发");

    const button = elements.analyzeEnvironment;
    const resultElement = elements.analysisResult;

    if (!button || !resultElement) {
        console.error("没有找到 AI 环境分析相关元素");
        return;
    }


    // 防止重复点击
    button.disabled = true;
    button.textContent = "✦ 分析中...";


    // 清空旧内容
    resultElement.innerHTML = "";

    const loadingElement = document.createElement("div");
    loadingElement.className = "ai-message-content";
    loadingElement.textContent = "正在分析当前家庭环境，请稍候...";

    resultElement.appendChild(loadingElement);


    try {

        // 组织室内外环境数据
        const environmentData = {
            indoorTemperature: indoorData.temperature,
            indoorHumidity: indoorData.humidity,
            outdoorTemperature: outdoorData.temperature,
            outdoorHumidity: outdoorData.humidity
        };

        console.log("发送环境数据：", environmentData);


        // 发送 POST 请求
        const response = await fetch(AI_ANALYSIS_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(environmentData)
        });

        if (!response.ok) {
            const errorText = await response.text();

            throw new Error(
                `环境分析请求失败：${response.status} ${errorText}`
            );
        }

        const result = await response.json();

        if (!result.answer) {
            throw new Error("AI 没有返回有效的分析结果");
        }


        // 创建 Markdown 内容容器
        const contentElement = document.createElement("div");
        contentElement.className = "ai-message-content";

        resultElement.innerHTML = "";
        resultElement.appendChild(contentElement);


        // 显示 AI 分析结果
        renderAiContent(
            contentElement,
            result.answer,
            "assistant"
        );

    } catch (error) {

        console.error("AI 环境分析失败：", error);

        resultElement.innerHTML = "";

        const errorElement = document.createElement("div");
        errorElement.className = "ai-message-content";
        errorElement.textContent =
            "抱歉，环境分析暂时失败：" + error.message;

        resultElement.appendChild(errorElement);

    } finally {

        button.disabled = false;
        button.textContent = "✦ 开始环境分析";
    }
}


// =====================================
// 创建一条 AI 聊天消息
// =====================================

function addAiMessage(content, role) {

    const messageElement = document.createElement("div");

    messageElement.className =
        role === "user"
            ? "ai-message user-message"
            : "ai-message assistant-message";


    // 创建头像
    const avatarElement = document.createElement("div");

    avatarElement.className = "ai-message-avatar";
    avatarElement.textContent = role === "user" ? "我" : "AI";


    // 创建消息内容
    const contentElement = document.createElement("div");

    contentElement.className = "ai-message-content";

    renderAiContent(contentElement, content, role);


    // 添加到消息区域
    messageElement.appendChild(avatarElement);
    messageElement.appendChild(contentElement);

    aiChatMessages.appendChild(messageElement);

    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

    return messageElement;
}


// =====================================
// AI 自由对话
// =====================================

async function sendAiMessage() {

    if (!aiChatInput || !aiChatMessages || !sendAiMessageButton) {
        return;
    }

    const prompt = aiChatInput.value.trim();

    if (!prompt || sendAiMessageButton.disabled) {
        return;
    }


    // 显示用户消息
    addAiMessage(prompt, "user");

    aiChatInput.value = "";


    // 修改按钮状态
    sendAiMessageButton.disabled = true;
    sendAiMessageButton.textContent = "思考中...";


    // 添加 AI 思考提示
    const thinkingMessage =
        addAiMessage("正在思考，请稍候...", "assistant");


    try {

        const response = await fetch(AI_CHAT_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                prompt: prompt
            })
        });

        if (!response.ok) {
            const errorText = await response.text();

            throw new Error(
                `AI 请求失败：${response.status} ${errorText}`
            );
        }

        const result = await response.json();

        if (!result.answer) {
            throw new Error("AI 没有返回有效内容");
        }


        // 获取刚才的思考消息内容区域
        const thinkingContent =
            thinkingMessage.querySelector(".ai-message-content");


        // 更新为 AI 正式回答
        renderAiContent(
            thinkingContent,
            result.answer,
            "assistant"
        );

    } catch (error) {

        console.error("AI 对话失败：", error);

        const thinkingContent =
            thinkingMessage.querySelector(".ai-message-content");

        thinkingContent.textContent =
            "抱歉，AI 暂时无法回复：" + error.message;

    } finally {

        sendAiMessageButton.disabled = false;
        sendAiMessageButton.textContent = "发送";

        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    }
}


// =====================================
// 事件绑定
// =====================================


// 天气查询按钮
if (elements.searchWeather) {

    elements.searchWeather.onclick = fetchWeather;

} else {

    console.error("没有找到天气查询按钮");
}


// 输入城市后按 Enter 查询天气
if (elements.weatherCity) {

    elements.weatherCity.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            fetchWeather();
        }
    });
}


// AI 环境分析按钮
if (elements.analyzeEnvironment && elements.analysisResult) {

    elements.analyzeEnvironment.onclick = analyzeEnvironment;

    console.log("HomeIoT：环境分析按钮绑定成功");

} else {

    console.error("没有找到环境分析按钮或分析结果区域");
}


// AI 对话发送按钮
if (sendAiMessageButton) {

    sendAiMessageButton.onclick = sendAiMessage;
}


// Enter 发送消息，Shift + Enter 换行
if (aiChatInput) {

    aiChatInput.addEventListener("keydown", function(event) {

        if (
            event.key === "Enter" &&
            !event.shiftKey &&
            !event.isComposing
        ) {

            event.preventDefault();

            sendAiMessage();
        }
    });
}


// =====================================
// 智能设备控制：蜂鸣器与 LED
// =====================================

// 获取设备控制区域的页面元素
const controlElements = {
    buzzerOn: document.getElementById("buzzerOn"),
    buzzerOff: document.getElementById("buzzerOff"),
    buzzerStatus: document.getElementById("buzzerStatus"),

    ledOn: document.getElementById("ledOn"),
    ledOff: document.getElementById("ledOff"),
    ledStatus: document.getElementById("ledStatus")
};


// 通用设备控制方法
async function sendDeviceControl(url, deviceName, enabled, statusElement, buttons) {

    // 防止请求过程中重复点击
    buttons.forEach(button => {
        if (button) {
            button.disabled = true;
        }
    });

    setText(statusElement, "指令发送中...");

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                [deviceName]: enabled
            })
        });

        const result = await response.json();

        if (!response.ok || result.success !== true) {
            throw new Error(result.message || `HTTP 请求失败：${response.status}`);
        }

        setText(statusElement, "指令已发送");

        console.log(`${deviceName}控制成功：`, result);

    } catch (error) {

        console.error(`${deviceName}控制失败：`, error);

        setText(statusElement, "发送失败");

        alert(`${deviceName}控制失败：${error.message}`);

    } finally {

        // 请求结束后恢复按钮
        buttons.forEach(button => {
            if (button) {
                button.disabled = false;
            }
        });
    }
}


// =====================================
// 蜂鸣器控制
// =====================================

if (
    controlElements.buzzerOn &&
    controlElements.buzzerOff &&
    controlElements.buzzerStatus
) {
    controlElements.buzzerOn.addEventListener("click", () => {
        sendDeviceControl(
            "/device/control/buzzerControl",
            "buzzer",
            true,
            controlElements.buzzerStatus,
            [controlElements.buzzerOn, controlElements.buzzerOff]
        );
    });

    controlElements.buzzerOff.addEventListener("click", () => {
        sendDeviceControl(
            "/device/control/buzzerControl",
            "buzzer",
            false,
            controlElements.buzzerStatus,
            [controlElements.buzzerOn, controlElements.buzzerOff]
        );
    });

    console.log("HomeIoT：蜂鸣器控制按钮绑定成功");

} else {
    console.warn("没有找到完整的蜂鸣器控制 HTML 元素");
}


// =====================================
// LED 小灯控制
// =====================================

if (
    controlElements.ledOn &&
    controlElements.ledOff &&
    controlElements.ledStatus
) {
    controlElements.ledOn.addEventListener("click", () => {

        sendDeviceControl(
            "/device/control/ledControl",
            "led",
            true,
            controlElements.ledStatus,
            [controlElements.ledOn, controlElements.ledOff]
        );
    });

    controlElements.ledOff.addEventListener("click", () => {
        sendDeviceControl(
            "/device/control/ledControl",
            "led",
            false,
            controlElements.ledStatus,
            [controlElements.ledOn, controlElements.ledOff]
        );
    });

    console.log("HomeIoT：LED 控制按钮绑定成功");

} else {
    console.warn("没有找到完整的 LED 控制 HTML 元素");
}


// =====================================
// 页面初始化
// =====================================

// 页面打开时获取设备数据和天气
fetchDeviceData();
fetchWeather();


// 每隔 2 秒更新一次设备数据
setInterval(fetchDeviceData, 2000);