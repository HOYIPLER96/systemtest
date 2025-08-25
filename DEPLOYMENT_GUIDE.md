# 🚀 GitHub部署指南 - 解决路径解析问题

## ❌ 问题描述
您遇到的错误：`[vite]: Rollup failed to resolve import "/src/main.tsx" from "/vercel/path0/index.html"`

这是因为Vite构建时路径解析问题导致的。

## ✅ 解决方案

### 1. 修复后的配置文件

#### `vite.config.ts` - 已修复
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
      },
    },
  },
  base: './', // 关键修复：使用相对路径
})
```

#### `index.html` - 已修复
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
    <script type="module" src="./src/main.tsx"></script> <!-- 关键修复：使用相对路径 -->
  </body>
</html>
```

### 2. 部署步骤

#### 方法1：GitHub Pages（推荐）

1. **推送代码到GitHub**
```bash
git add .
git commit -m "Fix Vite build configuration for GitHub Pages"
git push origin main
```

2. **启用GitHub Pages**
   - 进入仓库设置 → Pages
   - Source选择 "GitHub Actions"
   - 系统会自动使用我们配置的workflow

3. **等待自动部署**
   - 每次push到main分支都会自动构建和部署
   - 部署完成后，您的系统就可以通过 `https://用户名.github.io/仓库名` 访问

#### 方法2：Vercel部署

1. **连接Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 导入您的GitHub仓库

2. **配置构建设置**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **环境变量**
   - 无需额外配置

### 3. 本地测试构建

在部署前，先本地测试构建是否正常：

```bash
# 安装依赖
npm install

# 构建项目
npm run build

# 预览构建结果
npm run preview
```

### 4. 常见问题解决

#### 问题1：路径解析失败
**解决方案**：确保 `vite.config.ts` 中设置了 `base: './'`

#### 问题2：路由404错误
**解决方案**：确保部署平台支持SPA路由重定向

#### 问题3：静态资源加载失败
**解决方案**：检查所有资源路径是否使用相对路径

### 5. 部署后访问

- **GitHub Pages**: `https://用户名.github.io/仓库名`
- **Vercel**: `https://项目名.vercel.app`
- **Netlify**: `https://项目名.netlify.app`

## 🎯 关键修复点

1. **`base: './'`** - 使用相对路径基础
2. **`src="./src/main.tsx"`** - HTML中的相对路径
3. **`rollupOptions.input`** - 明确指定入口文件
4. **GitHub Actions** - 自动化构建部署

## 📞 如果还有问题

1. 检查浏览器控制台错误信息
2. 确认所有文件路径都是相对路径
3. 验证构建输出目录结构
4. 查看部署平台的构建日志

---

**现在您的系统应该可以成功部署到GitHub了！** 🎉
