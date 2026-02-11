#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
整蛊小程序启动脚本
启动本地HTTP服务器，方便测试整蛊效果
"""

import os
import sys
import webbrowser
from http.server import HTTPServer, SimpleHTTPRequestHandler

class CustomHandler(SimpleHTTPRequestHandler):
    """自定义HTTP请求处理器"""
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=os.path.dirname(os.path.abspath(__file__)), **kwargs)

def start_server(port=8000):
    """启动本地HTTP服务器"""
    try:
        # 获取服务器目录
        server_dir = os.path.dirname(os.path.abspath(__file__))
        print(f"正在启动服务器...")
        print(f"服务器目录: {server_dir}")
        print(f"访问地址: http://localhost:{port}")
        print()
        print("整蛊效果说明:")
        print("1. 打开页面后会模拟手机卡死")
        print("2. 疯狂弹出提示框: '由于您看片过多，存储空间不足'")
        print("3. 1秒后显示最终消息: '吓傻了吧，我是长止水～'")
        print()
        print("按 Ctrl+C 停止服务器")
        
        # 创建服务器
        server_address = ('', port)
        httpd = HTTPServer(server_address, CustomHandler)
        
        # 自动打开浏览器
        webbrowser.open(f'http://localhost:{port}')
        
        # 启动服务器
        httpd.serve_forever()
        
    except KeyboardInterrupt:
        print("\n服务器已停止")
        sys.exit(0)
    except Exception as e:
        print(f"服务器启动失败: {e}")
        sys.exit(1)

if __name__ == "__main__":
    start_server()