# 安装和运行指南

## 系统要求

在开始安装之前，请确保您的系统满足以下要求：

### 必需软件
- **Node.js 16.0.0 或更高版本**
- **npm 8.0.0 或更高版本** (通常随Node.js一起安装)

### 推荐配置
- **操作系统**: Windows 10/11, macOS 10.15+, Ubuntu 18.04+
- **内存**: 至少 4GB RAM
- **存储**: 至少 2GB 可用空间
- **浏览器**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## 安装步骤

### 1. 安装 Node.js

#### Windows 用户
1. 访问 [Node.js 官网](https://nodejs.org/)
2. 下载 LTS 版本 (推荐)
3. 运行安装程序，按照向导完成安装
4. 安装完成后，重启命令提示符或PowerShell

#### macOS 用户
```bash
# 使用 Homebrew 安装
brew install node

# 或者下载官方安装包
# 访问 https://nodejs.org/ 下载 macOS 版本
```

#### Linux 用户 (Ubuntu/Debian)
```bash
# 使用 apt 安装
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 或者使用 snap
sudo snap install node --classic
```

### 2. 验证安装

安装完成后，在命令行中验证：

```bash
node --version
npm --version
```

应该显示类似输出：
```
v18.17.0
9.6.7
```

### 3. 克隆或下载项目

#### 方法1: 使用 Git
```bash
git clone https://github.com/your-username/fee-collection-system.git
cd fee-collection-system
```

#### 方法2: 直接下载
1. 下载项目 ZIP 文件
2. 解压到本地目录
3. 在命令行中进入项目目录

### 4. 安装项目依赖

在项目根目录中运行：

```bash
npm install
```

这个过程可能需要几分钟时间，请耐心等待。

### 5. 启动开发服务器

```bash
npm run dev
```

启动成功后，您会看到类似输出：
```
  VITE v5.0.0  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### 6. 访问应用

在浏览器中打开 `http://localhost:3000/` 即可看到应用界面。

## 常见问题解决

### 问题1: 'npm' 不是内部或外部命令

**解决方案**:
1. 重新安装 Node.js
2. 重启命令提示符或PowerShell
3. 检查环境变量设置

### 问题2: 依赖安装失败

**解决方案**:
1. 清除 npm 缓存：`npm cache clean --force`
2. 删除 node_modules 文件夹和 package-lock.json
3. 重新运行 `npm install`

### 问题3: 端口被占用

**解决方案**:
1. 查找占用端口的进程：`netstat -ano | findstr :3000`
2. 终止进程或修改 Vite 配置中的端口号

### 问题4: 模块找不到

**解决方案**:
1. 确保在正确的项目目录中
2. 重新安装依赖：`npm install`
3. 检查 package.json 文件是否完整

## 开发工具推荐

### 代码编辑器
- **Visual Studio Code** (推荐)
  - 安装 React 和 TypeScript 扩展
  - 安装 Prettier 和 ESLint 扩展

### 浏览器扩展
- **React Developer Tools**
- **Redux DevTools** (如果使用 Redux)

### 调试工具
- **Chrome DevTools**
- **Firefox Developer Tools**

## 生产环境部署

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

### 部署到服务器
1. 运行 `npm run build` 生成 dist 文件夹
2. 将 dist 文件夹内容上传到 Web 服务器
3. 配置服务器支持 SPA 路由

## 项目结构说明

```
fee-collection-system/
├── src/                    # 源代码目录
│   ├── components/        # 可复用组件
│   ├── pages/            # 页面组件
│   ├── main.tsx          # 应用入口
│   ├── App.tsx           # 主应用组件
│   └── index.css         # 全局样式
├── public/                # 静态资源
├── package.json           # 项目配置和依赖
├── vite.config.ts         # Vite 构建配置
├── tsconfig.json          # TypeScript 配置
└── README.md              # 项目说明文档
```

## 技术支持

如果在安装或运行过程中遇到问题，请：

1. 检查本文档的常见问题部分
2. 查看项目 GitHub Issues
3. 联系技术支持团队

## 更新和维护

### 更新依赖
```bash
npm update
```

### 检查安全漏洞
```bash
npm audit
```

### 修复安全漏洞
```bash
npm audit fix
```

---

**注意**: 本系统仅供教育机构内部使用，请确保遵守相关法律法规和隐私保护要求。
