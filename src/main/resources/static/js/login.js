
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const account = document.getElementById("account").value.trim();
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("/user/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                account: account,
                password: password
            })
        });

        const result = await response.text();

        if (!response.ok) {
            throw new Error(result || "登录失败，请检查账号和密码");
        }

        loginMessage.textContent = "登录成功，正在进入首页...";
        loginMessage.style.color = "green";

        window.location.href = "/";

    } catch (error) {
        loginMessage.textContent = error.message;
        loginMessage.style.color = "red";
    }
});
