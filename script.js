// 整蛊小程序 - 手机卡死效果

// 页面加载完成后执行
window.onload = function() {
    // 禁用所有用户交互
    disableUserInteraction();
    
    // 开始疯狂弹提示框
    startAlertSpam();
    
    // 一段时间后显示最终消息
    setTimeout(showFinalMessage, 1000); // 3秒后显示最终消息
};

// 禁用用户交互
function disableUserInteraction() {
    // 禁用右键菜单
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
    });
    
    // 禁用鼠标点击
    document.addEventListener('click', function(e) {
        e.preventDefault();
        return false;
    });
    
    // 禁用键盘事件
    document.addEventListener('keydown', function(e) {
        e.preventDefault();
        return false;
    });
    
    // 禁用触摸事件
    document.addEventListener('touchstart', function(e) {
        e.preventDefault();
        return false;
    });
    
    document.addEventListener('touchmove', function(e) {
        e.preventDefault();
        return false;
    });
    
    document.addEventListener('touchend', function(e) {
        e.preventDefault();
        return false;
    });
}

// 疯狂弹提示框
function startAlertSpam() {
    // 提示消息内容
    const alertMessage = '由于您看片过多，存储空间不足';
    
    // 快速连续弹出提示框
    let alertCount = 0;
    const maxAlerts = 50; // 最大提示框数量
    
    const alertInterval = setInterval(function() {
        if (alertCount < maxAlerts) {
            try {
                alert(alertMessage);
                alertCount++;
            } catch (e) {
                // 忽略错误
            }
        } else {
            clearInterval(alertInterval);
        }
    }, 100); // 每100毫秒弹出一个提示框
}

// 显示最终消息
function showFinalMessage() {
    // 隐藏卡死屏幕
    const lockScreen = document.getElementById('lockScreen');
    if (lockScreen) {
        lockScreen.style.display = 'none';
    }
    
    // 显示最终消息
    const finalMessage = document.getElementById('finalMessage');
    if (finalMessage) {
        finalMessage.style.display = 'flex';
    }
    
    // 播放提示音（如果有）
    // 这里可以添加提示音播放代码
}

// 防止页面刷新
document.addEventListener('beforeunload', function(e) {
    e.preventDefault();
    e.returnValue = '';
    return '';
});