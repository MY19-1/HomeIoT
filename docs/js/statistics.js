
// 获取统计数据
function loadStatistics() {

    fetch("/device/statistics")
        .then(response => {
            if (!response.ok) {
                throw new Error("统计数据请求失败");
            }

            return response.json();
        })
        .then(data => {

            // 更新平均温度
            document.getElementById("averageTemp").textContent =
                formatTemperature(data.AverageTemp);

            // 更新最高温度
            document.getElementById("maxTemp").textContent =
                formatTemperature(data.MaxTemp);

            // 更新最低温度
            document.getElementById("minTemp").textContent =
                formatTemperature(data.MinTemp);

            // 更新历史采集总数
            document.getElementById("dataCount").textContent =
                data.Count ?? 0;

            // 更新页面提示
            document.getElementById("updateTime").textContent =
                "统计数据更新时间：" + new Date().toLocaleString();

        })
        .catch(error => {
            console.error("获取统计数据出错：", error);

            document.getElementById("updateTime").textContent =
                "统计数据加载失败，请检查后端服务";
        });
}

// 格式化温度
function formatTemperature(value) {

    if (value === null || value === undefined) {
        return "--";
    }

    return Number(value).toFixed(1);
}

// 页面加载完成后执行
document.addEventListener("DOMContentLoaded", loadStatistics);
