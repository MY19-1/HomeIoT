
// HomeIoT GitHub Pages 展示版
// 静态展示页面不提供真实登录、注册和退出登录功能。

const guestArea = document.getElementById("guestArea");
const userArea = document.getElementById("userArea");

// 展示访客区域，隐藏已登录用户区域
if (guestArea) {
    guestArea.hidden = false;
}

if (userArea) {
    userArea.hidden = true;
}

// 静态展示版不连接用户管理后端
console.log("HomeIoT：当前为静态演示模式，用户登录功能暂不可用。");
