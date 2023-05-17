document.addEventListener("DOMContentLoaded", function() {
    // 创建背景元素
    var bgDiv = document.createElement('div');
    bgDiv.id = 'bg-div';
    bgDiv.style.backgroundColor = 'white'; 
    bgDiv.style.position = 'fixed'; 
    bgDiv.style.top = '0'; 
    bgDiv.style.right = '0'; 
    bgDiv.style.bottom = '0'; 
    bgDiv.style.left = '0'; 
    bgDiv.style.zIndex = '-1';
    document.body.appendChild(bgDiv);
  
    // 在背景元素上随机添加图片
    for (var i = 0; i < 20; i++) {
      // 生成随机位置和大小
      var xPos = Math.floor(Math.random() * 100);
      var yPos = Math.floor(Math.random() * 100);
      var size = Math.floor(Math.random() * 101) + 100; 
  
      // 创建图片元素
      var img = document.createElement('img');
      img.src = '/static/media/logo.png';
      img.style.position = 'absolute';
      img.style.top = yPos + '%';
      img.style.left = xPos + '%';
      img.style.width = size + 'px';
      img.style.height = size + 'px';
      bgDiv.appendChild(img);
    }
  
    // 添加透明白色遮罩
    var maskDiv = document.createElement('div');
    maskDiv.id = 'blur-mask';
    maskDiv.style.position = 'absolute';
    maskDiv.style.top = '0'; 
    maskDiv.style.right = '0'; 
    maskDiv.style.bottom = '0'; 
    maskDiv.style.left = '0'; 
    maskDiv.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'; // 确保遮罩有一定的透明度
    maskDiv.style.backdropFilter = 'blur(3px)'; // Standard syntax
    maskDiv.style.webkitBackdropFilter = 'blur(3px)'; // Safari 9+ 
    bgDiv.appendChild(maskDiv);


    var usernameInput = document.getElementById('login-username');
    var passwordInput = document.getElementById('login-password');    
  
    // 限制用户名和密码输入框只能输入英文字符
    usernameInput.addEventListener('input', function() {
      this.value = this.value.replace(/[^a-zA-Z]/g, '');
    });
    
    passwordInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^a-zA-Z]/g, '');
    });
  

  });
  