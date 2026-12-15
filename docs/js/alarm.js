
// HomeIoT GitHub Pages 静态展示版
// 告警数据均为模拟数据，不连接真实后端。

const alarmTable = document.getElementById("alarmTable");

// 模拟告警数据
const demoAlarms = [
    {
        alarmType: "TEMPERATURE_HIGH",
        message: "室内温度超过安全阈值",
        alarmValue: "32.6℃",
        createTime: "2026-12-15T09:32:15",
        recoveryTime: null,
        status: "ACTIVE"
    },
    {
        alarmType: "HUMIDITY_LOW",
        message: "室内湿度低于正常范围",
        alarmValue: "26%",
        createTime: "2026-12-15T08:45:20",
        recoveryTime: null,
        status: "ACTIVE"
    },
    {
        alarmType: "TEMPERATURE_HIGH",
        message: "室内温度超过安全阈值",
        alarmValue: "31.8℃",
        createTime: "2026-12-14T16:20:10",
        recoveryTime: "2026-12-14T16:28:35",
        status: "RECOVERED"
    },
    {
        alarmType: "HUMIDITY_LOW",
        message: "室内湿度低于正常范围",
        alarmValue: "28%",
        createTime: "2026-12-14T10:15:42",
        recoveryTime: "2026-12-14T10:32:18",
        status: "RECOVERED"
    },
    {
        alarmType: "TEMPERATURE_LOW",
        message: "室内温度低于安全阈值",
        alarmValue: "8.5℃",
        createTime: "2026-12-13T22:10:05",
        recoveryTime: "2026-12-13T22:35:40",
        status: "RECOVERED"
    },
    {
        alarmType: "HUMIDITY_HIGH",
        message: "室内湿度超过正常范围",
        alarmValue: "76%",
        createTime: "2026-12-13T14:05:30",
        recoveryTime: "2026-12-13T14:18:12",
        status: "RECOVERED"
    }
];

// 告警类型转换
function getAlarmType(type) {
    const types = {
        TEMPERATURE_HIGH: "温度过高",
        TEMPERATURE_LOW: "温度过低",
        HUMIDITY_HIGH: "湿度过高",
        HUMIDITY_LOW: "湿度过低"
    };

    return types[type] || type || "未知告警";
}

// 时间格式化
function formatTime(time) {
    if (!time) {
        return "--";
    }

    return String(time).replace("T", " ");
}

// 加载模拟告警数据
function loadAlarms() {
    if (!alarmTable) return;

    // 复制数据，避免直接修改原始数组
    const alarms = [...demoAlarms];

    // 最新告警排在前面
    alarms.sort((a, b) =>
        new Date(b.createTime) - new Date(a.createTime)
    );

    // 统计告警数量
    const total = alarms.length;

    const active = alarms.filter(
        alarm => alarm.status === "ACTIVE"
    ).length;

    const recovered = alarms.filter(
        alarm => alarm.status === "RECOVERED"
    ).length;

    // 更新统计卡片
    document.getElementById("totalCount").textContent = total;
    document.getElementById("activeCount").textContent = active;
    document.getElementById("recoveredCount").textContent = recovered;

    // 清空原有表格
    alarmTable.replaceChildren();

    // 展示告警记录
    alarms.forEach(alarm => {
        const row = document.createElement("tr");

        const cells = [
            getAlarmType(alarm.alarmType),
            alarm.message || "--",
            alarm.alarmValue ?? "--",
            formatTime(alarm.createTime),
            formatTime(alarm.recoveryTime)
        ];

        cells.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // 告警状态
        const statusCell = document.createElement("td");
        const status = document.createElement("span");

        if (alarm.status === "ACTIVE") {
            status.className = "status active";
            status.textContent = "处理中";
        } else {
            status.className = "status recovered";
            status.textContent = "已恢复";
        }

        statusCell.appendChild(status);
        row.appendChild(statusCell);

        alarmTable.appendChild(row);
    });
}

// 点击刷新按钮
const refreshBtn = document.getElementById("refreshBtn");

if (refreshBtn) {
    refreshBtn.addEventListener("click", loadAlarms);
}

// 页面打开时加载数据
loadAlarms();

console.log("HomeIoT：当前为静态演示模式，告警数据为模拟数据。");
