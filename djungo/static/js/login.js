document.getElementById('login-form').addEventListener('submit', function(event) {
    // 阻止表单的默认提交行为
    event.preventDefault();

    // 验证用户名和密码
    var username = document.getElementById('login-username').value;
    var password = document.getElementById('login-password').value;
    if (username === 'admin' && password === 'password') {
        // 如果用户名和密码正确，重定向到新页面
        window.location.href = 'dashboard.html';
    } else {
        // 如果用户名或密码错误，显示错误消息
        alert('用户名或密码错误！');
    }
});
