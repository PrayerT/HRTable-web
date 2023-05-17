from django.contrib.auth import authenticate, login
from django.contrib.auth.decorators import login_required
from django.http import HttpResponseRedirect
from django.urls import reverse
from django.shortcuts import render
import logging
from django.contrib import messages

def index(request):
    logger = logging.getLogger(__name__)
    logger.setLevel(logging.DEBUG)

    if request.method == 'POST':
        # 处理登录表单逻辑
        username = request.POST['username']
        password = request.POST['password']
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            logger.debug('Login successful')
            return HttpResponseRedirect('/dashboard/')  # 重定向到 dashboard 页面
        else:
            logger.debug('Invalid login credentials')
            messages.error(request, '用户名或者密码错啦，再好好看看？')
            return HttpResponseRedirect(reverse('login'))
    else:
        return render(request, 'index.html')
    
@login_required
def dashboard_view(request):
    return render(request, 'dashboard.html')