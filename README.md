# CulinaryCanvas - 安全食谱管理API

一个使用Node.js、Express和MongoDB构建的安全RESTful API，实现了完整的用户认证和授权系统。

## 📋 项目概述

CulinaryCanvas是一个个人食谱管理平台的后端API，用户可以注册账户、登录，并创建、查看、更新和删除自己的食谱。该项目采用MVC架构模式，使用JWT进行身份验证，并实现了完整的授权机制确保用户只能访问和修改自己的数据。

## 🏗️ 技术栈

- **Node.js** - JavaScript运行环境
- **Express.js** - Web应用框架
- **MongoDB** - NoSQL数据库
- **Mongoose** - MongoDB对象建模工具
- **bcrypt** - 密码加密
- **jsonwebtoken (JWT)** - 用户认证
- **dotenv** - 环境变量管理

## 📁 项目结构（MVC模式）

```
culinarycanvas-api/
├── config/              # 配置文件
│   └── database.js      # 数据库连接配置
├── controllers/         # 控制器（业务逻辑）
│   ├── userController.js      # 用户认证控制器
│   └── recipeController.js    # 食谱CRUD控制器
├── models/              # 数据模型
│   ├── User.js          # 用户模型
│   └── Recipe.js        # 食谱模型
├── routes/              # 路由定义
│   ├── userRoutes.js    # 用户路由
│   └── recipeRoutes.js  # 食谱路由
├── middleware/          # 中间件
│   ├── auth.js          # JWT认证中间件
│   └── errorHandler.js  # 错误处理中间件
├── .env                 # 环境变量（需要创建）
├── .env.example         # 环境变量示例
├── .gitignore           # Git忽略文件
├── package.json         # 项目依赖
├── server.js            # 应用入口文件
└── README.md            # 项目文档
```

## 🚀 快速开始

### 1. 前置要求

- Node.js (v14或更高版本)
- MongoDB (本地安装或MongoDB Atlas云数据库)
- npm 或 yarn

### 2. 安装步骤

```bash
# 克隆仓库
git clone <your-repository-url>
cd culinarycanvas-api

# 安装依赖
npm install

# 创建环境变量文件
cp .env.example .env
```

### 3. 配置环境变量

编辑 `.env` 文件，设置以下变量：

```env
# MongoDB连接字符串
MONGODB_URI=mongodb://localhost:27017/culinarycanvas
# 或使用MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/culinarycanvas

# JWT密钥（请使用强密码）
JWT_SECRET=your_very_strong_secret_key_change_this_in_production

# 服务器端口
PORT=3000

# JWT过期时间
JWT_EXPIRES_IN=7d

# 环境
NODE_ENV=development
```

### 4. 启动服务器

```bash
# 开发模式（使用nodemon自动重启）
npm run dev

# 生产模式
npm start
```

服务器将在 `http://localhost:3000` 启动

## 📚 API文档

### 基础URL

```
http://localhost:3000/api
```

### 认证说明

受保护的路由需要在请求头中包含JWT令牌：

```
Authorization: Bearer <your_jwt_token>
```

---

### 用户认证端点

#### 1. 用户注册

**端点:** `POST /api/users/register`

**请求体:**
```json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```

**成功响应 (201):**
```json
{
  "success": true,
  "message": "注册成功",
  "data": {
    "user": {
      "id": "6456789...",
      "username": "testuser",
      "email": "test@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 2. 用户登录

**端点:** `POST /api/users/login`

**请求体:**
```json
{
  "username": "testuser",
  "password": "password123"
}
```

**成功响应 (200):**
```json
{
  "success": true,
  "message": "登录成功",
  "data": {
    "user": {
      "id": "6456789...",
      "username": "testuser",
      "email": "test@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### 食谱管理端点（需要认证）

#### 3. 创建食谱

**端点:** `POST /api/recipes`

**请求头:**
```
Authorization: Bearer <your_jwt_token>
```

**请求体:**
```json
{
  "title": "番茄炒蛋",
  "ingredients": ["鸡蛋 3个", "番茄 2个", "盐 适量", "油 适量"],
  "instructions": "1. 打散鸡蛋\n2. 切番茄\n3. 先炒鸡蛋\n4. 加入番茄翻炒\n5. 调味出锅",
  "prepTime": 15
}
```

**成功响应 (201):**
```json
{
  "success": true,
  "message": "食谱创建成功",
  "data": {
    "_id": "6456789...",
    "title": "番茄炒蛋",
    "ingredients": ["鸡蛋 3个", "番茄 2个", "盐 适量", "油 适量"],
    "instructions": "1. 打散鸡蛋\n2. 切番茄...",
    "prepTime": 15,
    "author": {
      "_id": "6456789...",
      "username": "testuser",
      "email": "test@example.com"
    },
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

#### 4. 获取所有食谱（当前用户）

**端点:** `GET /api/recipes`

**请求头:**
```
Authorization: Bearer <your_jwt_token>
```

**成功响应 (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "6456789...",
      "title": "番茄炒蛋",
      "ingredients": ["鸡蛋 3个", "番茄 2个"],
      "instructions": "...",
      "prepTime": 15,
      "author": {
        "_id": "6456789...",
        "username": "testuser"
      },
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

#### 5. 获取单个食谱

**端点:** `GET /api/recipes/:id`

**请求头:**
```
Authorization: Bearer <your_jwt_token>
```

**成功响应 (200):**
```json
{
  "success": true,
  "data": {
    "_id": "6456789...",
    "title": "番茄炒蛋",
    "ingredients": ["鸡蛋 3个", "番茄 2个"],
    "instructions": "...",
    "prepTime": 15,
    "author": {...}
  }
}
```

#### 6. 更新食谱

**端点:** `PUT /api/recipes/:id`

**请求头:**
```
Authorization: Bearer <your_jwt_token>
```

**请求体:**
```json
{
  "title": "升级版番茄炒蛋",
  "prepTime": 20
}
```

**成功响应 (200):**
```json
{
  "success": true,
  "message": "食谱更新成功",
  "data": {
    "_id": "6456789...",
    "title": "升级版番茄炒蛋",
    "prepTime": 20,
    ...
  }
}
```

**注意:** 只能更新自己创建的食谱

#### 7. 删除食谱

**端点:** `DELETE /api/recipes/:id`

**请求头:**
```
Authorization: Bearer <your_jwt_token>
```

**成功响应 (200):**
```json
{
  "success": true,
  "message": "食谱删除成功",
  "data": null
}
```

**注意:** 只能删除自己创建的食谱

---

## 🔒 安全特性

1. **密码加密**: 使用bcrypt对密码进行哈希加密（salt rounds: 10）
2. **JWT认证**: 使用JSON Web Token进行用户认证
3. **授权检查**: 确保用户只能访问和修改自己的数据
4. **数据验证**: 使用Mongoose Schema验证器验证输入数据
5. **错误处理**: 集中式错误处理，避免敏感信息泄露

## 🧪 测试API

### 使用cURL测试

```bash
# 1. 注册用户
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'

# 2. 登录（保存返回的token）
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'

# 3. 创建食谱（将YOUR_TOKEN替换为实际token）
curl -X POST http://localhost:3000/api/recipes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"番茄炒蛋","ingredients":["鸡蛋","番茄"],"instructions":"炒一炒","prepTime":15}'

# 4. 获取所有食谱
curl -X GET http://localhost:3000/api/recipes \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 使用Postman或Thunder Client测试

1. 导入API端点
2. 先调用注册或登录端点获取token
3. 在后续请求的Headers中添加：`Authorization: Bearer <token>`
4. 测试所有CRUD操作

## 📊 数据模型

### User（用户）
```javascript
{
  username: String (必填, 唯一, 3-30字符)
  email: String (必填, 唯一, 邮箱格式)
  password: String (必填, 加密存储, 最小6字符)
  createdAt: Date (自动生成)
  updatedAt: Date (自动更新)
}
```

### Recipe（食谱）
```javascript
{
  title: String (必填, 3-100字符)
  ingredients: [String] (必填, 至少1个)
  instructions: String (必填, 最小10字符)
  prepTime: Number (分钟, 1-1440)
  author: ObjectId (引用User, 必填)
  createdAt: Date (自动生成)
  updatedAt: Date (自动更新)
}
```

## ⚠️ 错误处理

API使用标准HTTP状态码和统一的错误响应格式：

```json
{
  "success": false,
  "error": "ValidationError",
  "message": "详细错误信息",
  "details": ["具体的验证错误"]
}
```

**常见状态码:**
- `200` - 成功
- `201` - 创建成功
- `400` - 请求错误（验证失败）
- `401` - 未认证
- `403` - 无权限
- `404` - 资源未找到
- `500` - 服务器错误

## 🛠️ 开发说明

### 项目特点

1. **MVC架构**: 清晰的代码组织结构
2. **RESTful设计**: 符合REST API最佳实践
3. **安全性**: 密码加密、JWT认证、授权检查
4. **数据验证**: 完整的输入验证和错误提示
5. **中文注释**: 详细的代码注释便于理解

### 环境要求

- Node.js v14+
- MongoDB v4.4+

## 📝 作业要求对照

| 要求 | 实现情况 | 文件位置 |
|------|---------|---------|
| Mongoose数据模型 | ✅ User和Recipe模型 | models/ |
| MVC架构 | ✅ 完整的MVC结构 | controllers/, routes/, models/ |
| 用户注册（bcrypt加密） | ✅ 实现 | controllers/userController.js |
| 用户登录（JWT） | ✅ 实现 | controllers/userController.js |
| JWT认证中间件 | ✅ 实现 | middleware/auth.js |
| CRUD操作 | ✅ 完整的增删改查 | controllers/recipeController.js |
| 授权检查 | ✅ 只能操作自己的数据 | controllers/recipeController.js |
| 集中式错误处理 | ✅ 实现 | middleware/errorHandler.js |
| API文档 | ✅ 详细的README | README.md |

## 📄 许可证

本项目仅用于教育目的。

## 👨‍💻 作者

[Your Name]

---

**注意**: 在生产环境中使用前，请务必：
1. 更改 `JWT_SECRET` 为强密码
2. 使用环境变量管理敏感信息
3. 启用HTTPS
4. 添加速率限制
5. 实施日志记录
6. 进行安全审计
