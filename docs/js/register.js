
const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");

// 图片验证码元素
const captchaImage = document.getElementById("captchaImage");
const captchaCode = document.getElementById("captchaCode");

// 邮箱验证码元素
const emailCode = document.getElementById("emailCode");
const sendEmailCodeBtn = document.getElementById("sendEmailCodeBtn");

// 刷新图片验证码
function refreshCaptcha() {
    captchaImage.src = "/user/captcha?t=" + Date.now();
    captchaCode.value = "";
}

// 点击图片刷新验证码
captchaImage.addEventListener("click", refreshCaptcha);


// 发送邮箱验证码
sendEmailCodeBtn.addEventListener("click", async function () {

    const email = document.getElementById("email").value.trim();
    const code = captchaCode.value.trim();

    if (!email) {
        registerMessage.textContent = "请先填写邮箱";
        return;
    }

    if (!code) {
        registerMessage.textContent = "请先输入图片验证码";
        return;
    }

    sendEmailCodeBtn.disabled = true;

    try {
        // 第一步：验证图片验证码
        const verifyResponse = await fetch("/user/captcha/verify", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                code: code
            })
        });

        const verifyResult = await verifyResponse.json();

        if (!verifyResponse.ok || !verifyResult.success) {
            throw new Error(verifyResult.message || "图片验证码验证失败");
        }

        // 第二步：图片验证码通过后，发送邮箱验证码
        const emailResponse = await fetch("/user/sendEmailCode", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email
            })
        });

        const emailResult = await emailResponse.json();

        if (!emailResponse.ok || !emailResult.success) {
            throw new Error(emailResult.message || "邮箱验证码发送失败");
        }

        registerMessage.textContent = "邮箱验证码已发送，请注意查收！";

        // 图片验证码已经使用，刷新一张新的
        refreshCaptcha();

        // 60秒倒计时，避免连续点击
        let remaining = 60;
        sendEmailCodeBtn.textContent = remaining + "秒后重新发送";

        const countdown = setInterval(function () {
            remaining--;

            if (remaining <= 0) {
                clearInterval(countdown);
                sendEmailCodeBtn.disabled = false;
                sendEmailCodeBtn.textContent = "发送验证码";
            } else {
                sendEmailCodeBtn.textContent = remaining + "秒后重新发送";
            }
        }, 1000);

    } catch (error) {
        console.error("发送邮箱验证码失败：", error);
        registerMessage.textContent = error.message;

        // 图片验证码可能已经被消费，重新获取
        refreshCaptcha();

        sendEmailCodeBtn.disabled = false;
        sendEmailCodeBtn.textContent = "发送验证码";
    }
});


// 注册表单提交
registerForm.addEventListener("submit", async function (event) {

    // 阻止浏览器默认提交
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const code = emailCode.value.trim();

    // 检查两次密码
    if (password !== confirmPassword) {
        registerMessage.textContent = "两次输入的密码不一致";
        return;
    }

    if (!code) {
        registerMessage.textContent = "请输入邮箱验证码";
        return;
    }

    try {
        const response = await fetch("/user/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password,
                email: email,
                emailCode: code
            })
        });

        const result = await response.text();

        if (!response.ok) {
            throw new Error(result || "注册失败，请稍后重试");
        }

        registerMessage.textContent = "注册成功！即将跳转登录页面";

        setTimeout(function () {
            window.location.href = "/login.html";
        }, 1500);

    } catch (error) {
        console.error("注册失败：", error);
        registerMessage.textContent = error.message;
    }
});