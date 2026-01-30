const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  let filePath = '.' + req.url;
  if (filePath === './') {
    filePath = './index.html';
  }

  const extname = String(path.extname(filePath)).toLowerCase();
  const mimeType = MIME_TYPES[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>404 - 页面未找到</h1><p>AI 产品经理学习指南</p>', 'utf-8');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>500 - 服务器错误</h1>', 'utf-8');
      }
    } else {
      res.writeHead(200, { 'Content-Type': mimeType + '; charset=utf-8' });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ AI 产品经理学习指南服务器已启动!`);
  console.log(`📝 端口: ${PORT}`);
  console.log(`🌐 本地访问: http://localhost:${PORT}/`);
  console.log(`📱 Codespace 访问: https://super-duper-space-carnival-69wvq6jxpqjgf4w9r-${PORT}.app.github.dev/`);
  console.log('');
  console.log('⚠️ 提示: 首次访问可能需要在 Codespace 界面点击"公开端口"按钮');
});
