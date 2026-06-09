# 语文思维训练 (Chinese Buddy Pro)

基于名师"语文思维工具"方法论的 AI 辅导训练系统。

## 核心方法

| 公式 | 板块 | 用途 |
|------|------|------|
| 波折构思法 | 写作 | 让故事一波三折 |
| 触物思人法 | 写作 | 写出深情开头 |
| 三连描写法 | 写作 | 人物描写三连击 |
| 诗词百宝箱 | 写作 | 引经据典 |
| 四步概括法 | 阅读 | 概括主旨 |
| 借景析情 | 阅读 | 环境描写作用 |
| 三步译文法 | 文言文 | 翻译三大难点 |

## 技术栈

- **前端**: 原生 HTML/CSS/JS（单页面应用）
- **AI**: DeepSeek API（通过 Cloudflare Functions 代理）
- **部署**: Cloudflare Pages（GitHub 自动部署）
- **存储**: localStorage（学生能力图谱）

## 部署步骤

1. 推送到 GitHub 仓库
2. 在 Cloudflare Dashboard 创建 Pages 项目，连接 GitHub 仓库
3. 构建设置：
   - 构建命令：留空
   - 输出目录：`public`
4. 添加环境变量：`DEEPSEEK_API_KEY` = 你的 API Key
5. 部署完成，访问 `https://chinese-buddy-pro.pages.dev`

## 项目结构

```
chinese-buddy-pro/
├── public/
│   ├── index.html       # 主应用
│   ├── _redirects       # SPA路由
│   └── data/
│       ├── methods.json    # 方法论知识库
│       ├── poems.json      # 古诗词素材
│       ├── excerpts.json   # 名著片段
│       └── questions.json  # 题库（用户提供）
├── functions/
│   └── api/
│       └── chat.js      # DeepSeek API 代理
├── wrangler.toml
└── README.md
```

## 数据文件说明

- `questions.json`: **由用户提供**真题/模拟题数据
- `poems.json`: 按情感分类的古诗词（诗词百宝箱素材）
- `excerpts.json`: 按写作技法分类的名著片段
- `methods.json`: 7大语文思维工具的元数据

## 本地开发

```bash
npx wrangler pages dev public --compatibility-date=2024-01-01
```
