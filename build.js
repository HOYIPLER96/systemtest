const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('开始构建项目...');

try {
  // 检查并创建必要的目录
  if (!fs.existsSync('dist')) {
    fs.mkdirSync('dist');
  }

  // 运行构建命令
  console.log('运行 npm run build...');
  execSync('npm run build', { stdio: 'inherit' });

  // 检查构建输出
  if (fs.existsSync('dist/index.html')) {
    console.log('✅ 构建成功！');
    
    // 显示构建输出文件
    const files = fs.readdirSync('dist');
    console.log('构建输出文件:', files);
  } else {
    console.log('❌ 构建失败：未找到 dist/index.html');
    process.exit(1);
  }

} catch (error) {
  console.error('构建过程中出现错误:', error.message);
  process.exit(1);
}
