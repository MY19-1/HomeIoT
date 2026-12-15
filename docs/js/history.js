
/**
 * HomeIoT GitHub Pages 静态展示版
 * 历史数据均为模拟数据，不连接真实后端。
 */

// 当前页码，从 0 开始
let currentPage = 0;

// 每页显示 10 条
const pageSize = 10;

// 保存当前查询结果
let historyData = [];

// 保存分页信息
let totalPages = 0;
let totalElements = 0;

// 获取页面元素
const elements = {
    chart: document.getElementById("historyChart"),
    chartStatus: document.getElementById("chartStatus"),
    tableBody: document.getElementById("historyTableBody"),
    recordCount: document.getElementById("recordCount"),
    pageInfo: document.getElementById("pageInfo"),
    prevPage: document.getElementById("prevPage"),
    nextPage: document.getElementById("nextPage")
};

// 模拟 ESP32 历史数据
const demoHistoryData = [
    { temp: 25.6, hum: 56, raw: 1860, lightDigital: 1, pir: 0 },
    { temp: 25.8, hum: 55, raw: 1830, lightDigital: 1, pir: 0 },
    { temp: 26.1, hum: 55, raw: 1750, lightDigital: 1, pir: 1 },
    { temp: 26.3, hum: 54, raw: 1690, lightDigital: 1, pir: 1 },
    { temp: 26.0, hum: 55, raw: 1720, lightDigital: 1, pir: 0 },
    { temp: 25.9, hum: 56, raw: 1800, lightDigital: 1, pir: 0 },
    { temp: 25.7, hum: 57, raw: 1920, lightDigital: 0, pir: 0 },
    { temp: 25.5, hum: 57, raw: 2010, lightDigital: 0, pir: 1 },
    { temp: 25.8, hum: 56, raw: 1950, lightDigital: 0, pir: 1 },
    { temp: 26.0, hum: 55, raw: 1880, lightDigital: 1, pir: 0 },

    { temp: 26.2, hum: 54, raw: 1810, lightDigital: 1, pir: 0 },
    { temp: 26.4, hum: 53, raw: 1760, lightDigital: 1, pir: 1 },
    { temp: 26.5, hum: 53, raw: 1700, lightDigital: 1, pir: 1 },
    { temp: 26.3, hum: 54, raw: 1680, lightDigital: 1, pir: 0 },
    { temp: 26.1, hum: 55, raw: 1740, lightDigital: 1, pir: 0 },
    { temp: 25.9, hum: 56, raw: 1820, lightDigital: 1, pir: 0 },
    { temp: 25.7, hum: 57, raw: 1900, lightDigital: 0, pir: 1 },
    { temp: 25.6, hum: 58, raw: 1980, lightDigital: 0, pir: 1 },
    { temp: 25.8, hum: 57, raw: 1930, lightDigital: 0, pir: 0 },
    { temp: 26.0, hum: 56, raw: 1850, lightDigital: 1, pir: 0 },

    { temp: 26.2, hum: 55, raw: 1790, lightDigital: 1, pir: 0 },
    { temp: 26.4, hum: 54, raw: 1720, lightDigital: 1, pir: 1 },
    { temp: 26.6, hum: 53, raw: 1650, lightDigital: 1, pir: 1 },
    { temp: 26.5, hum: 53, raw: 1680, lightDigital: 1, pir: 0 },
    { temp: 26.3, hum: 54, raw: 1750, lightDigital: 1, pir: 0 },
    { temp: 26.1, hum: 55, raw: 1810, lightDigital: 1, pir: 0 },
    { temp: 25.9, hum: 56, raw: 1890, lightDigital: 0, pir: 1 },
    { temp: 25.8, hum: 57, raw: 1970, lightDigital: 0, pir: 1 },
    { temp: 25.7, hum: 57, raw: 2000, lightDigital: 0, pir: 0 },
    { temp: 25.6, hum: 58, raw: 2050, lightDigital: 0, pir: 0 }
];

// 生成带有时间和设备信息的模拟记录
const demoBaseTime = new Date("2026-12-15T10:00:00");

const allHistoryData = demoHistoryData.map((item, index) => {
    const time = new Date(
        demoBaseTime.getTime() - index * 2 * 60 * 1000
    );

    return {
        device: "esp32-01",
        seq: 1286 - index,
        temp: item.temp,
        hum: item.hum,
        raw: item.raw,
        lightDigital: item.lightDigital,
        pir: item.pir,
        createTime: time.toISOString()
    };
}).reverse();

// 格式化时间
function formatTime(time) {
    if (!time) {
        return "--";
    }

    const date = new Date(time);

    if (Number.isNaN(date.getTime())) {
        return String(time);
    }

    return date.toLocaleString("zh-CN", {
        hour12: false
    });
}

// 获取模拟历史数据
function fetchHistoryData() {
    if (!elements.tableBody) return;

    // 计算总记录数和总页数
    totalElements = allHistoryData.length;
    totalPages = Math.ceil(totalElements / pageSize);

    // 根据当前页获取数据
    const start = currentPage * pageSize;
    const end = start + pageSize;

    historyData = allHistoryData.slice(start, end);

    // 更新页面
    renderTable();
    drawChart();
    updatePagination();

    if (elements.recordCount) {
        elements.recordCount.textContent =
            `共 ${totalElements} 条记录`;
    }

    if (elements.chartStatus) {
        elements.chartStatus.textContent = "演示数据加载成功";
    }
}

// 将历史数据渲染到表格
function renderTable() {
    if (!elements.tableBody) return;

    if (historyData.length === 0) {
        elements.tableBody.innerHTML = `
            <tr>
                <td colspan="8" class="empty-message">
                    暂无历史记录
                </td>
            </tr>
        `;
        return;
    }

    elements.tableBody.innerHTML = historyData.map(item => `
        <tr>
            <td>${item.device ?? "--"}</td>
            <td>${item.seq ?? "--"}</td>
            <td>${item.temp ?? "--"}</td>
            <td>${item.hum ?? "--"}</td>
            <td>${item.raw ?? "--"}</td>
            <td>
                ${item.lightDigital === 1
                    ? "有光"
                    : item.lightDigital === 0
                        ? "无光"
                        : "--"}
            </td>
            <td>
                ${item.pir === 1
                    ? "检测到人体"
                    : item.pir === 0
                        ? "未检测到人体"
                        : "--"}
            </td>
            <td>${formatTime(item.createTime)}</td>
        </tr>
    `).join("");
}

// 绘制温湿度折线图
function drawChart() {
    const canvas = elements.chart;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (!width || !height) return;

    const ratio = window.devicePixelRatio || 1;

    canvas.width = width * ratio;
    canvas.height = height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (historyData.length === 0) {
        ctx.fillStyle = "#8290a5";
        ctx.font = "14px Microsoft YaHei";
        ctx.textAlign = "center";
        ctx.fillText("暂无数据，无法绘制图表", width / 2, height / 2);
        return;
    }

    // 图表绘制区域
    const left = 55;
    const right = width - 55;
    const top = 25;
    const bottom = height - 45;

    const chartWidth = right - left;
    const chartHeight = bottom - top;

    // 按采集时间升序排列
    const data = [...historyData].sort((a, b) => {
        return new Date(a.createTime) - new Date(b.createTime);
    });

    const temperatures = data.map(item => Number(item.temp));
    const humidities = data.map(item => Number(item.hum));

    // 分别计算温度和湿度的范围
    function getRange(values) {
        const min = Math.min(...values);
        const max = Math.max(...values);

        if (min === max) {
            return {
                min: min - 1,
                max: max + 1
            };
        }

        const padding = (max - min) * 0.15;

        return {
            min: min - padding,
            max: max + padding
        };
    }

    const tempRange = getRange(temperatures);
    const humRange = getRange(humidities);

    // 绘制水平网格线
    ctx.strokeStyle = "#e9eef5";
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {
        const y = top + chartHeight * i / 4;

        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(right, y);
        ctx.stroke();

        // 左侧温度刻度
        const tempValue =
            tempRange.max -
            (tempRange.max - tempRange.min) * i / 4;

        ctx.fillStyle = "#2463a5";
        ctx.font = "11px Arial";
        ctx.textAlign = "right";
        ctx.fillText(tempValue.toFixed(1), left - 8, y + 4);

        // 右侧湿度刻度
        const humValue =
            humRange.max -
            (humRange.max - humRange.min) * i / 4;

        ctx.fillStyle = "#e39a36";
        ctx.textAlign = "left";
        ctx.fillText(humValue.toFixed(1), right + 8, y + 4);
    }

    // 根据数值计算坐标
    function getX(index) {
        if (data.length === 1) {
            return left + chartWidth / 2;
        }

        return left + index * chartWidth / (data.length - 1);
    }

    function getY(value, range) {
        return bottom -
            (value - range.min) /
            (range.max - range.min) * chartHeight;
    }

    // 绘制折线
    function drawLine(values, range, color) {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";

        values.forEach((value, index) => {
            const x = getX(index);
            const y = getY(value, range);

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // 绘制数据点
        values.forEach((value, index) => {
            const x = getX(index);
            const y = getY(value, range);

            ctx.beginPath();
            ctx.arc(x, y, 3.5, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
        });
    }

    // 温度折线
    drawLine(temperatures, tempRange, "#2463a5");

    // 湿度折线
    drawLine(humidities, humRange, "#e39a36");

    // 横坐标时间标签，最多显示 6 个
    const labelCount = Math.min(data.length, 6);

    ctx.fillStyle = "#8290a5";
    ctx.font = "11px Arial";
    ctx.textAlign = "center";

    for (let i = 0; i < labelCount; i++) {
        const index = labelCount === 1
            ? 0
            : Math.round(i * (data.length - 1) / (labelCount - 1));

        const time = data[index].createTime;

        if (!time) continue;

        const date = new Date(time);

        const label =
            `${String(date.getHours()).padStart(2, "0")}:` +
            `${String(date.getMinutes()).padStart(2, "0")}:` +
            `${String(date.getSeconds()).padStart(2, "0")}`;

        ctx.fillText(label, getX(index), bottom + 22);
    }
}

// 更新分页按钮
function updatePagination() {
    if (!elements.pageInfo) return;

    elements.pageInfo.textContent =
        `第 ${totalPages === 0 ? 0 : currentPage + 1} 页 / 共 ${totalPages} 页`;

    if (elements.prevPage) {
        elements.prevPage.disabled = currentPage <= 0;
    }

    if (elements.nextPage) {
        elements.nextPage.disabled =
            totalPages === 0 || currentPage >= totalPages - 1;
    }
}

// 上一页
if (elements.prevPage) {
    elements.prevPage.addEventListener("click", () => {
        if (currentPage > 0) {
            currentPage--;
            fetchHistoryData();
        }
    });
}

// 下一页
if (elements.nextPage) {
    elements.nextPage.addEventListener("click", () => {
        if (currentPage < totalPages - 1) {
            currentPage++;
            fetchHistoryData();
        }
    });
}

// 窗口大小改变时重新绘制图表
window.addEventListener("resize", drawChart);

// 页面打开时加载第一页
fetchHistoryData();

console.log("HomeIoT：历史记录页面已进入静态演示模式。");
