
const alarmTable = document.getElementById("alarmTable");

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

// 获取告警数据
async function loadAlarms() {
    alarmTable.innerHTML = `
        <tr>
            <td colspan="6" class="loading">正在加载告警数据...</td>
        </tr>
    `;

    try {
        const response = await fetch("/alarm");

        if (!response.ok) {
            throw new Error("请求失败：" + response.status);
        }

        const alarms = await response.json();

        // 最新的告警排在前面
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

        document.getElementById("totalCount").textContent = total;
        document.getElementById("activeCount").textContent = active;
        document.getElementById("recoveredCount").textContent = recovered;

        // 没有告警记录
        if (total === 0) {
            alarmTable.innerHTML = `
                <tr>
                    <td colspan="6" class="empty">
                        暂无告警记录，当前没有检测到异常事件
                    </td>
                </tr>
            `;
            return;
        }

        // 展示告警记录
        alarmTable.replaceChildren();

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

    } catch (error) {
        console.error("获取告警数据失败：", error);

        alarmTable.innerHTML = `
            <tr>
                <td colspan="6" class="error">
                    告警数据加载失败，请检查后端服务
                </td>
            </tr>
        `;
    }
}

// 点击刷新按钮
document.getElementById("refreshBtn").addEventListener(
    "click",
    loadAlarms
);

// 页面打开时加载数据
loadAlarms();

// 每5秒自动刷新一次
setInterval(loadAlarms, 5000);
