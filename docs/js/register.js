
// HomeIoT GitHub Pages 静态展示版
// 当前页面仅用于界面展示，不提供真实注册功能。

const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");

const captchaImage = document.getElementById("captchaImage");
const captchaCode = document.getElementById("captchaCode");

const emailCode = document.getElementById("emailCode");
const sendEmailCodeBtn = document.getElementById("sendEmailCodeBtn");

// 图片验证码展示提示
function refreshCaptcha() {
    if (registerMessage) {
        registerMessage.textContent =
            "当前为静态演示模式，验证码功能暂不可用。";
        registerMessage.style.color = "#e39a36";
    }

    if (captchaCode) {
        captchaCode.value = "";
    }
}

// 点击图片验证码时提示
if (captchaImage) {
    captchaImage.addEventListener("click", refreshCaptcha);
}

// 发送邮箱验证码
if (sendEmailCodeBtn) {
    sendEmailCodeBtn.addEventListener("click", function (event) {
        event.preventDefault();

        if (registerMessage) {
            registerMessage.textContent =
                "当前为静态演示模式，不会发送真实邮箱验证码。";
            registerMessage.style.color = "#e39a36";
        }
    });
}

// 注册表单提交
if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const password =
            document.getElementById("password")?.value || "";

        const confirmPassword =
            document.getElementById("confirmPassword")?.value || "";

        // 保留原有密码一致性检查
        if (password !== confirmPassword) {
            registerMessage.textContent = "两次输入的密码不一致";
            registerMessage.style.color = "red";
            return;
        }

        if (registerMessage) {
            registerMessage.textContent =
                "当前为项目静态演示模式，暂不提供真实注册功能。";
            registerMessage.style.color = "#e39a36";
        }

        console.log("HomeIoT：静态演示模式，不执行注册请求。");
    });
}

console.log("HomeIoT：注册页面已进入静态演示模式。");
