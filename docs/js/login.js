
// HomeIoT GitHub Pages 静态展示版
// 当前页面仅用于界面展示，不提供真实用户登录功能。

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (loginMessage) {
            loginMessage.textContent =
                "当前为项目静态演示模式，暂不提供真实登录功能。";

            loginMessage.style.color = "#e39a36";
        }

        console.log("HomeIoT：静态演示模式，不执行登录请求。");
    });
}
