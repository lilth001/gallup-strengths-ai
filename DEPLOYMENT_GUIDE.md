# 盖洛普优势分析应用 - 部署指南

## 项目已改造完成
- ✅ 已从 Gemini API 迁移到阿里云通义千问 API
- ✅ 无需国际信用卡，支持支付宝支付
- ✅ 国内可稳定访问

---

## 第一步：获取通义千问 API 密钥

### 1. 访问阿里云百炼平台
打开浏览器访问：https://bailian.console.aliyun.com/

### 2. 登录/注册
- 使用阿里云账号登录（支持支付宝扫码登录）
- 如果没有账号，注册一个（新用户有免费额度）

### 3. 开通 DashScope 服务
- 进入控制台后，点击左侧菜单 "模型服务"
- 找到 "通义千问" 模型
- 点击 "开通服务"（新用户有免费额度，足够测试使用）

### 4. 创建 API Key
- 在控制台点击右上角头像旁边的 "API-KEY 管理"
- 或直接访问：https://bailian.console.aliyun.com/#/api-key
- 点击 "创建新的 API KEY"
- **复制并保存你的 API Key**（格式类似：sk-xxxxxxxxxxxxxx）

---

## 第二步：部署到 Vercel

### 方式一：使用命令行（推荐）

#### 1. 登录 Vercel
在项目目录打开终端，运行：
```bash
cd ~/Downloads/copy-of-盖洛普优势分析-ai
vercel login
```

按 Enter 键打开浏览器，选择登录方式（建议用 GitHub 账号）

#### 2. 部署项目
```bash
vercel
```

按照提示回答：
- `Set up and deploy?` → 输入 `Y`
- `Which scope?` → 选择你的账号（回车）
- `Link to existing project?` → 输入 `N`
- `What's your project's name?` → 回车（使用默认名称）
- `In which directory is your code located?` → 回车

#### 3. 添加环境变量
```bash
vercel env add QWEN_API_KEY
```

按照提示：
- `What's the value of QWEN_API_KEY?` → 粘贴你的通义千问 API Key
- `Add to which Environments?` → 选择所有环境（Production, Preview, Development）

#### 4. 生产环境部署
```bash
vercel --prod
```

完成后会显示你的网站地址，例如：
```
✅ Production: https://your-app-name.vercel.app
```

---

### 方式二：使用 Vercel 网页界面

#### 1. 访问 Vercel
打开 https://vercel.com/ 并登录

#### 2. 导入项目
- 点击 "Add New Project"
- 选择 "Import Git Repository" 或直接拖拽项目文件夹

#### 3. 配置项目
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

#### 4. 添加环境变量
在 "Environment Variables" 部分：
- **Name**: `QWEN_API_KEY`
- **Value**: 你的通义千问 API Key
- 勾选所有环境：Production, Preview, Development

#### 5. 部署
点击 "Deploy" 按钮，等待部署完成

---

## 第三步：测试你的应用

1. 打开部署完成后的 URL（例如 https://your-app-name.vercel.app）
2. 点击开始测试
3. 回答问题
4. 查看优势分析结果

---

## 常见问题

### Q: API 调用失败怎么办？
A: 检查以下几点：
1. API Key 是否正确配置
2. 通义千问服务是否已开通
3. 是否有剩余额度（登录阿里云控制台查看）

### Q: 部署成功但页面打不开？
A:
1. 检查 Vercel 部署日志是否有错误
2. 打开浏览器控制台（F12）查看错误信息
3. 确认环境变量是否正确配置

### Q: 如何更新部署？
A: 在项目目录运行：
```bash
vercel --prod
```

### Q: 通义千问 API 收费吗？
A:
- 新用户有免费额度
- 收费后按调用量计费，价格很便宜
- qwen-plus 模型：约 0.004元/千tokens
- 查看详情：https://help.aliyun.com/zh/model-studio/pricing

---

## 技术支持

如有问题，可以：
1. 查看阿里云百炼文档：https://help.aliyun.com/zh/model-studio/
2. 查看 Vercel 文档：https://vercel.com/docs

---

## 项目文件说明

- `services/qwenService.ts` - 通义千问 API 调用服务
- `.env.local` - 本地环境变量（不会上传到 Git）
- `vercel.json` - Vercel 部署配置
- `vite.config.ts` - 项目构建配置

---

祝你部署成功！🎉
