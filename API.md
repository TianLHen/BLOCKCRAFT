# BlockCraft Community API 文档

## 概述

BlockCraft Community 是一个《我的世界》玩家社区的后端 API，使用 Node.js + Express + TypeScript + MongoDB 构建。

**基础 URL**: `http://localhost:5000/api`

## 技术栈

- **框架**: Express.js
- **语言**: TypeScript
- **数据库**: MongoDB (Mongoose ODM)
- **认证**: JWT (jsonwebtoken)
- **密码加密**: bcrypt
- **文件上传**: multer
- **输入验证**: express-validator

## 数据模型

### User (用户)

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| username | String | 是 | 用户名，3-20字符，唯一 |
| email | String | 是 | 邮箱，唯一 |
| password | String | 是 | 密码（加密存储），最少6字符 |
| avatar | String | 否 | 头像URL |
| role | Enum | 否 | 用户角色: `user`, `admin` |
| minecraftUUID | String | 否 | 游戏内UUID |
| bio | String | 否 | 个人简介，最多200字符 |
| followers | ObjectId[] | 否 | 粉丝列表 |
| following | ObjectId[] | 否 | 关注列表 |
| likedPosts | ObjectId[] | 否 | 点赞的帖子 |

### Post (帖子)

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| title | String | 是 | 标题，5-100字符 |
| content | String | 是 | 内容，最少10字符 |
| author | ObjectId | 是 | 作者ID，关联User |
| category | Enum | 是 | 分类: `discussion`, `tutorial`, `showcase`, `resource`, `help` |
| tags | String[] | 否 | 标签数组 |
| images | String[] | 否 | 图片URL数组 |
| likes | ObjectId[] | 否 | 点赞用户ID数组 |
| commentsCount | Number | 否 | 评论数，默认0 |
| views | Number | 否 | 浏览量，默认0 |
| isPinned | Boolean | 否 | 是否置顶，默认false |
| isEssence | Boolean | 否 | 是否精华，默认false |
| isLocked | Boolean | 否 | 是否锁定，默认false |

### Comment (评论)

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| content | String | 是 | 评论内容，1-1000字符 |
| author | ObjectId | 是 | 作者ID，关联User |
| post | ObjectId | 是 | 所属帖子ID，关联Post |
| parentComment | ObjectId | 否 | 父评论ID（回复时） |
| replies | ObjectId[] | 否 | 回复评论ID数组 |
| likes | ObjectId[] | 否 | 点赞用户ID数组 |
| isDeleted | Boolean | 否 | 是否已删除，默认false |

### Skin (皮肤)

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| name | String | 是 | 皮肤名称，2-50字符 |
| description | String | 否 | 描述，最多500字符 |
| author | ObjectId | 是 | 作者ID，关联User |
| imageUrl | String | 是 | 预览图片URL |
| downloadUrl | String | 是 | 下载链接 |
| category | Enum | 是 | 分类: `warrior`, `magic`, `animal`, `anime`, `movie`, `game`, `original` |
| tags | String[] | 否 | 标签数组 |
| likes | ObjectId[] | 否 | 点赞用户ID数组 |
| downloads | Number | 否 | 下载次数，默认0 |
| views | Number | 否 | 浏览量，默认0 |
| isFeatured | Boolean | 否 | 是否精选，默认false |
| isNew | Boolean | 否 | 是否新品，默认true |
| isApproved | Boolean | 否 | 是否审核通过，默认true |

## API 接口

### 认证接口 (Auth)

#### POST /api/auth/register - 用户注册

**请求体:**
```json
{
  "username": "player123",
  "email": "player@example.com",
  "password": "password123"
}
```

**响应 (201):**
```json
{
  "success": true,
  "message": "注册成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "60d21b4667d0d8992e610c85",
      "username": "player123",
      "email": "player@example.com",
      "avatar": "",
      "role": "user"
    }
  }
}
```

#### POST /api/auth/login - 用户登录

**请求体:**
```json
{
  "email": "player@example.com",
  "password": "password123"
}
```

**响应 (200):**
```json
{
  "success": true,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "60d21b4667d0d8992e610c85",
      "username": "player123",
      "email": "player@example.com",
      "avatar": "",
      "role": "user"
    }
  }
}
```

#### GET /api/auth/me - 获取当前用户信息

**需要认证:** 是

**请求头:**
```
Authorization: Bearer <token>
```

**响应 (200):**
```json
{
  "success": true,
  "data": {
    "_id": "60d21b4667d0d8992e610c85",
    "username": "player123",
    "email": "player@example.com",
    "avatar": "",
    "role": "user",
    "bio": "",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### PUT /api/auth/profile - 更新用户资料

**需要认证:** 是

**请求体:**
```json
{
  "bio": "热爱我的世界的玩家",
  "minecraftUUID": "abc123-def456",
  "avatar": "https://example.com/avatar.png"
}
```

**响应 (200):**
```json
{
  "success": true,
  "message": "更新成功",
  "data": { ... }
}
```

### 帖子接口 (Posts)

#### GET /api/posts - 获取帖子列表

**查询参数:**
- `page` (可选): 页码，默认1
- `limit` (可选): 每页数量，默认10
- `category` (可选): 分类筛选
- `sortBy` (可选): 排序方式: `createdAt`, `hot`, `views`
- `search` (可选): 搜索关键词

**响应 (200):**
```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "_id": "60d21b4667d0d8992e610c85",
        "title": "【教程】1.20生存指南",
        "content": "...",
        "author": {
          "_id": "60d21b4667d0d8992e610c86",
          "username": "player123",
          "avatar": ""
        },
        "category": "tutorial",
        "likes": [],
        "commentsCount": 10,
        "views": 100,
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 100,
      "totalPages": 10,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

#### GET /api/posts/:id - 获取帖子详情

**响应 (200):**
```json
{
  "success": true,
  "data": {
    "post": { ... },
    "comments": [ ... ]
  }
}
```

#### POST /api/posts - 发布新帖

**需要认证:** 是

**请求体:**
```json
{
  "title": "我的建筑展示",
  "content": "这是我的建筑作品...",
  "category": "showcase",
  "tags": ["建筑", "创意"],
  "images": ["https://example.com/image1.png"]
}
```

**响应 (201):**
```json
{
  "success": true,
  "message": "发布成功",
  "data": { ... }
}
```

#### PUT /api/posts/:id - 更新帖子

**需要认证:** 是（仅作者或管理员）

**响应 (200):**
```json
{
  "success": true,
  "message": "更新成功",
  "data": { ... }
}
```

#### DELETE /api/posts/:id - 删除帖子

**需要认证:** 是（仅作者或管理员）

**响应 (200):**
```json
{
  "success": true,
  "message": "删除成功"
}
```

#### POST /api/posts/:id/like - 点赞/取消点赞帖子

**需要认证:** 是

**响应 (200):**
```json
{
  "success": true,
  "message": "点赞成功",
  "data": {
    "liked": true
  }
}
```

### 评论接口 (Comments)

#### GET /api/posts/:postId/comments - 获取帖子评论

**响应 (200):**
```json
{
  "success": true,
  "data": [ ... ]
}
```

#### POST /api/posts/:postId/comments - 发表评论

**需要认证:** 是

**请求体:**
```json
{
  "content": "写得太好了！",
  "parentCommentId": "60d21b4667d0d8992e610c85"
}
```

**响应 (201):**
```json
{
  "success": true,
  "message": "评论成功",
  "data": { ... }
}
```

#### DELETE /api/posts/comments/:id - 删除评论

**需要认证:** 是（仅作者或管理员）

#### POST /api/posts/comments/:id/like - 点赞/取消点赞评论

**需要认证:** 是

### 皮肤接口 (Skins)

#### GET /api/skins - 获取皮肤列表

**查询参数:**
- `page` (可选): 页码，默认1
- `limit` (可选): 每页数量，默认12
- `category` (可选): 分类筛选
- `sortBy` (可选): 排序方式: `createdAt`, `popular`, `downloads`, `likes`
- `search` (可选): 搜索关键词

**响应 (200):**
```json
{
  "success": true,
  "data": {
    "skins": [ ... ],
    "pagination": { ... }
  }
}
```

#### GET /api/skins/:id - 获取皮肤详情

**响应 (200):**
```json
{
  "success": true,
  "data": { ... }
}
```

#### POST /api/skins/upload - 上传皮肤

**需要认证:** 是

**Content-Type:** `multipart/form-data`

**字段:**
- `skin`: PNG格式皮肤文件（最大5MB）
- `name`: 皮肤名称
- `description`: 描述（可选）
- `category`: 分类
- `tags`: 标签（逗号分隔，可选）

**响应 (201):**
```json
{
  "success": true,
  "message": "上传成功",
  "data": { ... }
}
```

#### PUT /api/skins/:id - 更新皮肤信息

**需要认证:** 是（仅作者或管理员）

#### DELETE /api/skins/:id - 删除皮肤

**需要认证:** 是（仅作者或管理员）

#### POST /api/skins/:id/like - 点赞/取消点赞皮肤

**需要认证:** 是

#### POST /api/skins/:id/download - 记录下载

**响应 (200):**
```json
{
  "success": true,
  "message": "下载成功",
  "data": {
    "downloadUrl": "/uploads/skin-file.png"
  }
}
```

### 健康检查

#### GET /api/health - 健康检查

**响应 (200):**
```json
{
  "success": true,
  "message": "BlockCraft API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 认证说明

### JWT Token 使用

需要认证的接口需要在请求头中携带 JWT Token:

```http
Authorization: Bearer <your-token-here>
```

### 中间件

- `authenticateToken`: 验证JWT token，必须有效
- `optionalAuth`: 可选认证，有token则解析，没有也可以访问
- `requireAdmin`: 验证用户是否为管理员

## 错误响应格式

所有错误响应遵循统一格式:

```json
{
  "success": false,
  "error": "错误类型",
  "message": "错误说明",
  "details": [...]  // 可选，详细错误信息
}
```

## HTTP 状态码

| 状态码 | 说明 |
|--------|------|
| 200 | 成功 |
| 201 | 创建成功 |
| 400 | 请求参数错误 |
| 401 | 未认证 |
| 403 | 权限不足 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

## 启动项目

### 前置要求

- Node.js 18+
- MongoDB 4.4+

### 安装依赖

```bash
pnpm install
```

### 环境配置

复制 `.env.example` 为 `.env` 并配置:

```bash
cp .env.example .env
# 编辑 .env 文件
```

### 启动开发服务器

```bash
pnpm dev
```

### 类型检查

```bash
pnpm ts-check
```

## 文件存储

上传的文件存储在 `uploads/` 目录下，通过 `/uploads/` 路径访问。

## 安全措施

1. **密码加密**: 使用 bcrypt 进行密码哈希
2. **JWT认证**: 使用 jsonwebtoken 进行身份验证
3. **输入验证**: 使用 express-validator 验证所有输入
4. **CORS配置**: 支持跨域请求
5. **文件大小限制**: 限制上传文件大小为5MB
6. **文件类型验证**: 只允许指定格式的文件
