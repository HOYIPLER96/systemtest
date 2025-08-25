# 🚀 GitHub 部署指南

本指南将帮助您将业乐教育中心催费管理系统部署到GitHub。

## 📋 前置要求

1. **GitHub账户**: 确保您有一个GitHub账户
2. **Git安装**: 在本地安装Git
3. **Node.js环境**: 确保Node.js已安装

## 🔧 本地Git配置

### 1. 配置Git用户信息
```bash
git config --global user.name "您的GitHub用户名"
git config --global user.email "您的邮箱地址"
```

### 2. 配置SSH密钥（推荐）
```bash
# 生成SSH密钥
ssh-keygen -t rsa -b 4096 -C "您的邮箱地址"

# 将公钥添加到GitHub
# 复制 ~/.ssh/id_rsa.pub 文件内容到GitHub SSH Keys设置
```

## 📁 创建GitHub仓库

### 1. 在GitHub上创建新仓库
- 访问 [GitHub](https://github.com)
- 点击 "New repository"
- 仓库名称: `yele-education-fee-system`
- 描述: `业乐教育中心催费管理系统`
- 选择 "Public" 或 "Private"
- 不要初始化README、.gitignore或LICENSE（我们本地已有）

### 2. 复制仓库地址
- HTTPS: `https://github.com/用户名/yele-education-fee-system.git`
- SSH: `git@github.com:用户名/yele-education-fee-system.git`

## 🔄 上传项目到GitHub

### 1. 初始化本地Git仓库
```bash
# 在项目根目录执行
git init
```

### 2. 添加远程仓库
```bash
# 使用HTTPS
git remote add origin https://github.com/用户名/yele-education-fee-system.git

# 或使用SSH
git remote add origin git@github.com:用户名/yele-education-fee-system.git
```

### 3. 添加所有文件
```bash
git add .
```

### 4. 提交更改
```bash
git commit -m "Initial commit: 业乐教育中心催费管理系统"
```

### 5. 推送到GitHub
```bash
git branch -M main
git push -u origin main
```

## 📝 项目文件说明

### 核心文件
- `README.md` - 项目说明文档
- `LICENSE` - MIT许可证
- `.gitignore` - Git忽略文件
- `package.json` - 项目依赖配置
- `tsconfig.json` - TypeScript配置
- `vite.config.ts` - Vite构建配置

### 源代码文件
- `src/` - 所有源代码文件
- `src/App.tsx` - 主应用组件
- `src/main.tsx` - 应用入口
- `src/pages/` - 页面组件
- `src/components/` - 功能组件
- `src/contexts/` - React上下文

### 示例数据文件
- `示例学生数据.csv` - CSV格式示例数据
- `业乐教育中心学生资料示例.xlsx` - Excel格式示例数据
- `测试学生数据.xlsx` - 测试用数据文件

## 🌐 GitHub Pages 部署（可选）

### 1. 构建生产版本
```bash
npm run build
```

### 2. 启用GitHub Pages
- 在仓库设置中找到 "Pages"
- Source选择 "Deploy from a branch"
- Branch选择 "main" 和 "/docs"
- 点击 "Save"

### 3. 创建docs目录
```bash
# 创建docs目录
mkdir docs

# 复制构建文件到docs
cp -r dist/* docs/

# 提交并推送
git add docs/
git commit -m "Add GitHub Pages deployment"
git push
```

## 🔄 更新维护

### 日常更新流程
```bash
# 1. 拉取最新更改
git pull origin main

# 2. 进行代码修改

# 3. 添加更改
git add .

# 4. 提交更改
git commit -m "描述您的更改"

# 5. 推送到GitHub
git push origin main
```

### 版本标签管理
```bash
# 创建版本标签
git tag -a v1.0.0 -m "版本1.0.0发布"

# 推送标签
git push origin v1.0.0
```

## 📚 有用的Git命令

```bash
# 查看状态
git status

# 查看提交历史
git log --oneline

# 查看分支
git branch

# 切换分支
git checkout 分支名

# 合并分支
git merge 分支名

# 查看远程仓库
git remote -v
```

## 🚨 注意事项

1. **敏感信息**: 确保不要提交包含敏感信息的文件
2. **大文件**: 避免提交过大的文件（>100MB）
3. **依赖文件**: `node_modules/` 已添加到 `.gitignore`
4. **环境变量**: 不要提交 `.env` 文件
5. **构建文件**: `dist/` 目录已添加到 `.gitignore`

## 🆘 常见问题

### Q: 推送失败怎么办？
A: 检查网络连接和SSH密钥配置

### Q: 如何回退到之前的版本？
A: 使用 `git reset --hard HEAD~1` 或 `git revert`

### Q: 如何解决合并冲突？
A: 手动编辑冲突文件，然后 `git add` 和 `git commit`

## 📞 技术支持

如果遇到问题，请：
1. 检查GitHub文档
2. 查看Git错误信息
3. 在GitHub Issues中提问

---

**祝您部署顺利！🚀**
