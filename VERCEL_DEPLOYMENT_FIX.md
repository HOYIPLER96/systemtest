# 🚀 Vercel部署问题修复指南

## ❌ 当前问题
```
error during build:
Could not resolve "./src/main.tsx" from "index.html"
file: /vercel/path0/index.html
```

## ✅ 解决方案

### 方法1：使用GitHub Pages（推荐）

由于Vercel存在路径解析问题，建议使用GitHub Pages：

1. **推送代码到GitHub**
```bash
git add .
git commit -m "Fix Vite configuration for deployment"
git push origin main
```

2. **启用GitHub Pages**
   - 进入仓库设置 → Pages
   - Source选择 "GitHub Actions"
   - 系统会自动使用我们配置的workflow

### 方法2：修复Vercel部署

如果坚持使用Vercel，请按以下步骤操作：

#### 步骤1：更新vite.config.ts
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
```

#### 步骤2：确保index.html使用绝对路径
```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>业乐教育中心催费管理系统</title>
    <meta name="description" content="业乐教育中心催费管理系统 - 智能化管理学生缴费，自动化催收流程" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

#### 步骤3：简化vercel.json
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### 方法3：本地构建后上传

1. **本地构建**
```bash
npm install
npm run build
```

2. **检查构建结果**
```bash
npm run preview
```

3. **手动上传dist文件夹到Vercel**

## 🔧 故障排除

### 问题1：路径解析失败
- 确保使用绝对路径 `/src/main.tsx`
- 移除 `base: './'` 设置

### 问题2：构建失败
- 检查Node.js版本（推荐18.x）
- 确保所有依赖已安装
- 检查TypeScript配置

### 问题3：部署后空白页面
- 检查浏览器控制台错误
- 确认路由配置正确
- 验证静态资源路径

## 📋 推荐部署流程

1. **使用GitHub Pages**（最稳定）
2. **本地测试构建**
3. **推送代码到GitHub**
4. **等待自动部署**
5. **访问您的系统**

## 🎯 关键修复点

1. **绝对路径**: 使用 `/src/main.tsx` 而不是 `./src/main.tsx`
2. **简化配置**: 移除复杂的Vite配置
3. **标准构建**: 使用 `npm run build` 命令
4. **GitHub Actions**: 自动化部署流程

---

**建议：使用GitHub Pages部署，避免Vercel的路径解析问题！** 🎉
