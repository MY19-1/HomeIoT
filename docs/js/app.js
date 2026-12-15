
// HomeIoT GitHub Pages 展示版
// 仅用于静态演示，不连接真实后端、数据库、MQTT 或 ESP32。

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

    indoorTemperature: document.getElementById("indoorTemperature"),
    indoorHumidity: document.getElementById("indoorHumidity"),
    indoorLight: document.getElementById("indoorLight"),
    indoorPir: document.getElementById("indoorPir"),

    weatherCity: document.getElementById("weatherCity"),
    searchWeather: document.getElementById("searchWeather"),
    outdoorTemperature: document.getElementById("outdoorTemperature"),
    outdoorHumidity: document.getElementById("outdoorHumidity"),
    outdoorApparentTemperature: document.getElementById("outdoorApparentTemperature"),
    outdoorWindSpeed: document.getElementById("outdoorWindSpeed"),
    outdoorWeatherDescription: document.getElementById("outdoorWeatherDescription"),
    weatherUpdateTime: document.getElementById("weatherUpdateTime"),

    temperatureDifference: document.getElementById("temperatureDifference"),
    humidityDifference: document.getElementById("humidityDifference"),
    temperatureDifferenceText: document.getElementById("temperatureDifferenceText"),
    humidityDifferenceText: document.getElementById("humidityDifferenceText"),
    differenceStatus: document.getElementById("differenceStatus"),

    analyzeEnvironment: document.getElementById("analyzeEnvironment"),
    analysisResult: document.getElementById("analysisResult")
};

const aiChatInput = document.getElementById("aiChatInput");
const sendAiMessageButton = document.getElementById("sendAiMessage");
const aiChatMessages = document.getElementById("aiChatMessages");

const controlElements = {
    buzzerOn: document.getElementById("buzzerOn"),
    buzzerOff: document.getElementById("buzzerOff"),
    buzzerStatus: document.getElementById("buzzerStatus"),
    ledOn: document.getElementById("ledOn"),
    ledOff: document.getElementById("ledOff"),
    ledStatus: document.getElementById("ledStatus")
};

let indoorData = { temperature: 25.6, humidity: 56 };
let outdoorData = { temperature: 18.2, humidity: 48 };

function setText(element, value) {
    if (element) element.textContent = value;
}

function formatNumber(value, digits = 1) {
    const number = Number(value);
    return Number.isFinite(number) ? number.toFixed(digits) : "--";
}

// 更新室内外环境差异
function updateEnvironmentDifference() {
    const tempDiff = indoorData.temperature - outdoorData.temperature;
    const humDiff = indoorData.humidity - outdoorData.humidity;

    setText(elements.temperatureDifference,
        `${tempDiff > 0 ? "+" : ""}${formatNumber(tempDiff)}°C`);

    setText(elements.humidityDifference,
        `${humDiff > 0 ? "+" : ""}${formatNumber(humDiff)}%`);

    setText(elements.temperatureDifferenceText,
        tempDiff > 0 ? "室内温度高于室外" :
        tempDiff < 0 ? "室内温度低于室外" : "室内外温度相同");

    setText(elements.humidityDifferenceText,
        humDiff > 0 ? "室内湿度高于室外" :
        humDiff < 0 ? "室内湿度低于室外" : "室内外湿度相同");

    setText(elements.differenceStatus, "演示数据");
}

// 展示模拟设备数据
function showDemoDeviceData() {
    const sample = {
        device: "esp32-01",
        seq: 1286,
        uptime: "02:14:36",
        temp: 25.6,
        hum: 56,
        raw: 1860,
        lightDigital: 1,
        pir: 0
    };

    setText(elements.deviceId, sample.device);
    setText(elements.sequence, sample.seq);
    setText(elements.uptime, sample.uptime);
    setText(elements.temperature, sample.temp);
    setText(elements.humidity, sample.hum);
    setText(elements.lightRaw, sample.raw);
    setText(elements.lightDigital, sample.lightDigital === 1 ? "有光" : "无光");
    setText(elements.pir, sample.pir === 1 ? "检测到人体" : "未检测到人体");

    setText(elements.indoorTemperature, formatNumber(sample.temp));
    setText(elements.indoorHumidity, `${sample.hum}%`);
    setText(elements.indoorLight, sample.raw);
    setText(elements.indoorPir, sample.pir === 1 ? "检测到人体" : "未检测到人体");

    setText(elements.deviceStatus, "演示模式");

    if (elements.statusDot) {
        elements.statusDot.className = "status-dot online";
    }

    setText(elements.updateTime, "示例数据 · 非实时");

    indoorData.temperature = sample.temp;
    indoorData.humidity = sample.hum;

    updateEnvironmentDifference();
}

// 展示模拟天气数据
function showDemoWeather(city = "上海") {
    const sample = {
        temperature: 18.2,
        humidity: 48,
        apparent: 17.5,
        wind: 12.4,
        description: "多云"
    };

    setText(elements.outdoorTemperature, formatNumber(sample.temperature));
    setText(elements.outdoorHumidity, `${sample.humidity}%`);
    setText(elements.outdoorApparentTemperature, `${formatNumber(sample.apparent)}°C`);
    setText(elements.outdoorWindSpeed, `${formatNumber(sample.wind)} km/h`);
    setText(elements.outdoorWeatherDescription, `${city} · ${sample.description}（示例）`);
    setText(elements.weatherUpdateTime, "演示天气数据 · 非实时");

    outdoorData.temperature = sample.temperature;
    outdoorData.humidity = sample.humidity;

    updateEnvironmentDifference();
}

// AI 内容展示
function renderAiContent(element, content, role = "assistant") {
    if (!element) return;

    if (role === "user") {
        element.textContent = content;
        return;
    }

    if (typeof marked !== "undefined" && typeof DOMPurify !== "undefined") {
        element.innerHTML = DOMPurify.sanitize(marked.parse(content));
    } else {
        element.textContent = content;
    }
}

// 模拟 AI 环境分析
function showDemoAnalysis() {
    if (!elements.analysisResult) return;

    const answer = [
        "### HomeIoT 环境分析（演示）",
        "",
        `- **室内温度：** ${formatNumber(indoorData.temperature)}°C`,
        `- **室内湿度：** ${formatNumber(indoorData.humidity, 0)}%`,
        `- **室外温度：** ${formatNumber(outdoorData.temperature)}°C`,
        `- **室外湿度：** ${formatNumber(outdoorData.humidity, 0)}%`,
        "",
        "当前样例数据显示，室内温度略高于室外，湿度处于较为舒适的范围。建议保持适当通风，并根据实际环境调整。",
        "",
        "注：这是预设演示文案，不是真实 AI 分析结果。"
    ].join("\n");

    elements.analysisResult.innerHTML = "";

    const content = document.createElement("div");
    content.className = "ai-message-content";

    elements.analysisResult.appendChild(content);
    renderAiContent(content, answer);
}

// 添加 AI 聊天消息
function addAiMessage(content, role) {
    if (!aiChatMessages) return null;

    const message = document.createElement("div");

    message.className = role === "user"
        ? "ai-message user-message"
        : "ai-message assistant-message";

    const avatar = document.createElement("div");
    avatar.className = "ai-message-avatar";
    avatar.textContent = role === "user" ? "我" : "AI";

    const body = document.createElement("div");
    body.className = "ai-message-content";

    renderAiContent(body, content, role);

    message.appendChild(avatar);
    message.appendChild(body);

    aiChatMessages.appendChild(message);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

    return message;
}

// 模拟 AI 对话
function sendDemoAiMessage() {
    if (!aiChatInput || !aiChatMessages || !sendAiMessageButton) return;

    const prompt = aiChatInput.value.trim();

    if (!prompt) return;

    addAiMessage(prompt, "user");
    aiChatInput.value = "";

    const reply = [
        "这是 HomeIoT 静态展示页面，当前没有连接真实 AI 服务。",
        "",
        "在正式系统中，你的问题会发送到 Spring Boot 后端，再由后端调用大语言模型生成回答。",
        "",
        `本次演示收到的问题是：“${prompt}”`
    ].join("\n");

    addAiMessage(reply, "assistant");
}

// 模拟设备控制状态
function setDemoControlStatus(statusElement, enabled) {
    setText(
        statusElement,
        enabled ? "演示：已开启（未连接设备）" : "演示：已关闭（未连接设备）"
    );
}

// 天气查询：只改变展示内容，不请求真实接口
if (elements.searchWeather) {
    elements.searchWeather.addEventListener("click", () => {
        const city = elements.weatherCity?.value.trim() || "上海";
        showDemoWeather(city);
    });
}

if (elements.weatherCity) {
    elements.weatherCity.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            const city = elements.weatherCity.value.trim() || "上海";
            showDemoWeather(city);
        }
    });
}

// AI 环境分析按钮
if (elements.analyzeEnvironment) {
    elements.analyzeEnvironment.addEventListener("click", showDemoAnalysis);
}

// AI 对话按钮
if (sendAiMessageButton) {
    sendAiMessageButton.addEventListener("click", sendDemoAiMessage);
}

if (aiChatInput) {
    aiChatInput.addEventListener("keydown", event => {
        if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
            event.preventDefault();
            sendDemoAiMessage();
        }
    });
}

// 蜂鸣器按钮：仅改变页面文字，不控制真实设备
if (controlElements.buzzerOn) {
    controlElements.buzzerOn.addEventListener("click", () => {
        setDemoControlStatus(controlElements.buzzerStatus, true);
    });
}

if (controlElements.buzzerOff) {
    controlElements.buzzerOff.addEventListener("click", () => {
        setDemoControlStatus(controlElements.buzzerStatus, false);
    });
}

// LED 按钮：仅改变页面文字，不控制真实设备
if (controlElements.ledOn) {
    controlElements.ledOn.addEventListener("click", () => {
        setDemoControlStatus(controlElements.ledStatus, true);
    });
}

if (controlElements.ledOff) {
    controlElements.ledOff.addEventListener("click", () => {
        setDemoControlStatus(controlElements.ledStatus, false);
    });
}

// 页面初始化：使用静态样例数据，不请求后端，也不进行轮询
showDemoDeviceData();
showDemoWeather(elements.weatherCity?.value.trim() || "上海");

if (controlElements.buzzerStatus) {
    setText(controlElements.buzzerStatus, "演示模式 · 未连接设备");
}

if (controlElements.ledStatus) {
    setText(controlElements.ledStatus, "演示模式 · 未连接设备");
}
