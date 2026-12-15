
// HomeIoT GitHub Pages 静态展示版
// 使用模拟数据展示设备历史统计，不连接真实后端。

// 格式化温度
function formatTemperature(value) {
    if (value === null || value === undefined) {
        return "--";
    }

    return Number(value).toFixed(1);
}

// 加载模拟统计数据
function loadStatistics() {
    const statistics = {
        AverageTemp: 25.8,
        MaxTemp: 29.4,
        MinTemp: 22.1,
        Count: 1286
    };

    // 更新平均温度
    document.getElementById("averageTemp").textContent =
        formatTemperature(statistics.AverageTemp);

    // 更新最高温度
    document.getElementById("maxTemp").textContent =
        formatTemperature(statistics.MaxTemp);

    // 更新最低温度
    document.getElementById("minTemp").textContent =
        formatTemperature(statistics.MinTemp);

    // 更新历史采集总数
    document.getElementById("dataCount").textContent =
        statistics.Count;

    // 更新页面提示
    document.getElementById("updateTime").textContent =
        "当前为静态演示数据";
}

// 页面加载完成后执行
document.addEventListener("DOMContentLoaded", loadStatistics);
