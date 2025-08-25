# 🎓 业乐教育中心催费管理系统

> **Toon Fun Learning Hub - Automated Fee Collection System**

一个现代化的教育机构学费催缴管理系统，基于React + TypeScript + Ant Design构建，提供完整的学费催收、学生管理、数据分析和报表功能。

## ✨ 主要功能

### 🔐 安全认证系统
- 用户登录认证
- 路由保护
- 会话管理
- 安全登出

### 👥 学生数据管理
- Excel文件导入（支持多页）
- 学生信息管理
- 批量数据处理
- 数据验证和错误检测

### 💰 催费管理
- 智能催收任务生成
- WhatsApp消息发送
- 催收进度追踪
- 收款状态管理
- 催收历史记录

### 📊 数据分析与报表
- 实时统计仪表板
- 催收成功率分析
- 收款趋势图表
- 自定义报表导出

### ⚙️ 系统配置
- 收费标准设置
- 催收规则配置
- 公假管理
- 系统参数调整

## 🚀 技术栈

- **前端框架**: React 18 + TypeScript
- **UI组件库**: Ant Design 5
- **构建工具**: Vite
- **状态管理**: React Context API
- **路由管理**: React Router 6
- **数据处理**: SheetJS (Excel)
- **样式**: CSS3 + Ant Design

## 📦 安装与运行

### 环境要求
- Node.js 16.0+
- npm 8.0+

### 快速开始

1. **克隆仓库**
```bash
git clone https://github.com/yourusername/yele-education-fee-system.git
cd yele-education-fee-system
```

2. **安装依赖**
```bash
npm install
```

3. **启动开发服务器**
```bash
npm run dev
```

4. **访问系统**
打开浏览器访问 `http://localhost:3000`

### 默认登录信息
- **用户名**: `admin`
- **密码**: `123456`

## 📁 项目结构

```
yele-education-fee-system/
├── README.md                    # 项目说明文档
├── package.json                 # 项目依赖配置
├── tsconfig.json               # TypeScript配置
├── vite.config.ts              # Vite构建配置
├── index.html                  # 入口HTML文件
├── src/
│   ├── main.tsx               # 应用入口
│   ├── App.tsx                # 主应用组件
│   ├── index.css              # 全局样式
│   ├── contexts/
│   │   └── AuthContext.tsx    # 认证上下文
│   ├── components/
│   │   ├── Auth/
│   │   │   └── ProtectedRoute.tsx
│   │   ├── Dashboard/
│   │   │   └── QuickStats.tsx
│   │   ├── DataImport/
│   │   │   └── ExcelUploader.tsx
│   │   ├── Filters/
│   │   │   └── SmartFilters.tsx
│   │   ├── Layout/
│   │   │   └── MainLayout.tsx
│   │   ├── Students/
│   │   │   └── StudentDataManager.tsx
│   │   └── Collection/
│   │       └── CollectionManager.tsx
│   └── pages/
│       ├── Login.tsx          # 登录页面
│       ├── Dashboard.tsx      # 仪表板
│       ├── DataImport.tsx     # 数据导入
│       ├── StudentManagement.tsx # 学生管理
│       ├── FeeCollection.tsx  # 催费管理
│       ├── Reports.tsx        # 报表分析
│       ├── Settings.tsx       # 系统设置
│       └── UserGuide.tsx      # 用户指南
├── 示例学生数据.csv            # 示例数据文件
├── 业乐教育中心学生资料示例.xlsx # Excel示例文件
└── 测试学生数据.xlsx          # 测试数据文件
```

## 🔧 配置说明

### 环境变量
系统使用本地存储，无需额外环境变量配置。

### 端口配置
默认端口：3000
如需修改，可在 `vite.config.ts` 中调整。

## 📱 功能使用指南

### 1. 学生数据导入
- 支持 `.xlsx` 和 `.xls` 格式
- 自动识别多页Excel文件
- 数据验证和错误提示
- 批量导入处理

### 2. 催费管理
- 自动生成催收任务
- WhatsApp消息模板
- 催收进度追踪
- 收款状态更新

### 3. 数据导出
- 催收报表导出
- 学生名单导出
- 自定义数据筛选
- 多种格式支持

## 🛡️ 安全特性

- 用户认证和授权
- 路由保护
- 会话管理
- 数据验证
- 安全提示

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- 项目维护者: [您的姓名]
- 邮箱: [您的邮箱]
- 项目链接: [GitHub仓库地址]

## 🙏 致谢

感谢所有为这个项目做出贡献的开发者和用户！

---

**⭐ 如果这个项目对您有帮助，请给我们一个星标！**
