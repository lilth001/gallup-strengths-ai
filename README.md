# 盖洛普优势分析 AI 应用

基于阿里云通义千问的盖洛普优势识别测评工具。

## 特性

- ✅ 使用阿里云通义千问 API（国内可访问）
- ✅ 支持支付宝支付，无需国际信用卡
- ✅ 24 道专业测评题目
- ✅ AI 智能分析生成个性化优势报告
- ✅ 识别前 5 大标志性主题
- ✅ 提供可行动的建议

## 快速开始

### 本地运行

1. 安装依赖
```bash
npm install
```

2. 配置 API Key
在 `.env.local` 文件中设置你的通义千问 API Key：
```
QWEN_API_KEY=你的API密钥
```

3. 运行开发服务器
```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
```

## 部署指南

详细部署步骤请查看 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

### 快速部署到 Vercel

1. 登录 Vercel
```bash
vercel login
```

2. 部署项目
```bash
vercel
```

3. 添加环境变量
```bash
vercel env add QWEN_API_KEY
```

4. 生产部署
```bash
vercel --prod
```

## 获取通义千问 API Key

1. 访问 https://bailian.console.aliyun.com/
2. 登录阿里云账号（支持支付宝）
3. 开通 DashScope 服务
4. 创建 API Key

新用户有免费额度，足够测试使用。

## 技术栈

- React 19
- TypeScript
- Vite
- 阿里云通义千问 API
- Tailwind CSS（通过内联样式实现）

## 项目结构

```
.
├── App.tsx                    # 主应用组件
├── components/                # UI 组件
├── services/
│   └── qwenService.ts        # 通义千问 API 服务
├── types.ts                   # TypeScript 类型定义
├── constants.ts               # 测评题目常量
├── vite.config.ts            # Vite 配置
├── vercel.json               # Vercel 部署配置
└── DEPLOYMENT_GUIDE.md       # 详细部署指南
```

## 常见问题

**Q: 为什么不使用 Gemini API？**
A: Gemini API 需要国际信用卡支付，对国内用户不友好。通义千问支持支付宝，更适合国内使用。

**Q: API 调用费用是多少？**
A: qwen-plus 模型约 0.004元/千tokens，一次完整测评成本不到 0.1 元。

**Q: 可以部署到其他平台吗？**
A: 可以！支持任何支持 Node.js 的托管平台，如 Netlify、阿里云、腾讯云等。

## License

MIT
