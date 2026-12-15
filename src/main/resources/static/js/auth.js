
// 获取页面元素
const guestArea = document.getElementById("guestArea");
const userArea = document.getElementById("userArea");
const currentUserName = document.getElementById("currentUserName");

const logoutModal = document.getElementById("logoutModal");
const cancelLogout = document.getElementById("cancelLogout");
const confirmLogout = document.getElementById("confirmLogout");

// 获取当前登录状态
async function checkLoginStatus() {
    try {
        const response = await fetch("/user/status");

        if (!response.ok) {
            throw new Error("获取登录状态失败");
        }

        const result = await response.json();

        if (result.loggedIn) {
            // 已登录：显示用户区域
            guestArea.hidden = true;
            userArea.hidden = false;

            currentUserName.textContent = result.userName || "用户";
        } else {
            // 未登录：显示登录和注册入口
            guestArea.hidden = false;
            userArea.hidden = true;
        }

    } catch (error) {
        console.error("登录状态获取失败：", error);

        // 状态获取失败时，不显示已登录信息
        guestArea.hidden = false;
        userArea.hidden = true;
    }
}

// 点击用户区域，打开退出登录弹窗
userArea.addEventListener("click", function () {
    logoutModal.hidden = false;
});

// 点击取消，关闭弹窗
cancelLogout.addEventListener("click", function () {
    logoutModal.hidden = true;
});

// 点击弹窗外部，关闭弹窗
logoutModal.addEventListener("click", function (event) {
    if (event.target === logoutModal) {
        logoutModal.hidden = true;
    }
});

// 确认退出登录
confirmLogout.addEventListener("click", async function () {
    confirmLogout.disabled = true;
    confirmLogout.textContent = "正在退出...";

    try {
        const response = await fetch("/user/logout", {
            method: "POST"
        });

        if (!response.ok) {
            throw new Error("退出登录失败");
        }

        // 退出成功，刷新首页
        window.location.reload();

    } catch (error) {
        alert(error.message);
        confirmLogout.disabled = false;
        confirmLogout.textContent = "确认退出";
    }
});

// 页面加载时检查登录状态
checkLoginStatus();
