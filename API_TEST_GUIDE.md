# API测试指南

这个文档提供了详细的API测试步骤和示例。

## 准备工作

1. 确保MongoDB正在运行
2. 启动服务器：`npm run dev`
3. 使用Postman、Thunder Client、cURL或任何HTTP客户端

---

## 测试流程

### 步骤1: 注册新用户

**方法:** POST
**URL:** `http://localhost:3000/api/users/register`
**请求头:**
```
Content-Type: application/json
```

**请求体:**
```json
{
  "username": "zhangsan",
  "email": "zhangsan@example.com",
  "password": "123456"
}
```

**预期响应:**
- 状态码: 201
- 返回用户信息和JWT token
- 保存返回的token供后续使用

**cURL命令:**
```bash
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "zhangsan",
    "email": "zhangsan@example.com",
    "password": "123456"
  }'
```

---

### 步骤2: 用户登录

**方法:** POST
**URL:** `http://localhost:3000/api/users/login`
**请求头:**
```
Content-Type: application/json
```

**请求体:**
```json
{
  "username": "zhangsan",
  "password": "123456"
}
```

**预期响应:**
- 状态码: 200
- 返回JWT token
- **重要:** 复制token，在后续所有请求中使用

**cURL命令:**
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "zhangsan",
    "password": "123456"
  }'
```

---

### 步骤3: 创建食谱（需要token）

**方法:** POST
**URL:** `http://localhost:3000/api/recipes`
**请求头:**
```
Content-Type: application/json
Authorization: Bearer <你的token>
```

**请求体:**
```json
{
  "title": "红烧肉",
  "ingredients": [
    "五花肉 500克",
    "生抽 2勺",
    "老抽 1勺",
    "冰糖 30克",
    "料酒 2勺",
    "八角 2个",
    "姜片 适量"
  ],
  "instructions": "1. 五花肉切块焯水\n2. 锅中放油，炒糖色\n3. 加入肉块翻炒\n4. 加入调料和水\n5. 小火炖煮1小时\n6. 大火收汁",
  "prepTime": 90
}
```

**预期响应:**
- 状态码: 201
- 返回创建的食谱信息
- 注意返回的 `_id`，用于更新和删除

**cURL命令:**
```bash
# 将YOUR_TOKEN替换为实际的token
curl -X POST http://localhost:3000/api/recipes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "红烧肉",
    "ingredients": ["五花肉 500克", "生抽 2勺", "老抽 1勺", "冰糖 30克"],
    "instructions": "1. 五花肉切块焯水\n2. 锅中放油，炒糖色\n3. 加入肉块翻炒",
    "prepTime": 90
  }'
```

---

### 步骤4: 获取所有食谱（当前用户）

**方法:** GET
**URL:** `http://localhost:3000/api/recipes`
**请求头:**
```
Authorization: Bearer <你的token>
```

**预期响应:**
- 状态码: 200
- 返回当前用户的所有食谱列表

**cURL命令:**
```bash
curl -X GET http://localhost:3000/api/recipes \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### 步骤5: 获取单个食谱

**方法:** GET
**URL:** `http://localhost:3000/api/recipes/:id`
**请求头:**
```
Authorization: Bearer <你的token>
```

**示例:** `http://localhost:3000/api/recipes/6456789abcdef123456`

**预期响应:**
- 状态码: 200
- 返回指定ID的食谱

**cURL命令:**
```bash
# 将RECIPE_ID替换为实际的食谱ID
curl -X GET http://localhost:3000/api/recipes/RECIPE_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### 步骤6: 更新食谱

**方法:** PUT
**URL:** `http://localhost:3000/api/recipes/:id`
**请求头:**
```
Content-Type: application/json
Authorization: Bearer <你的token>
```

**请求体:**（只需要包含要更新的字段）
```json
{
  "title": "秘制红烧肉",
  "prepTime": 100
}
```

**预期响应:**
- 状态码: 200
- 返回更新后的食谱

**注意:** 只能更新自己创建的食谱

**cURL命令:**
```bash
curl -X PUT http://localhost:3000/api/recipes/RECIPE_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "秘制红烧肉",
    "prepTime": 100
  }'
```

---

### 步骤7: 删除食谱

**方法:** DELETE
**URL:** `http://localhost:3000/api/recipes/:id`
**请求头:**
```
Authorization: Bearer <你的token>
```

**预期响应:**
- 状态码: 200
- 确认删除成功

**注意:** 只能删除自己创建的食谱

**cURL命令:**
```bash
curl -X DELETE http://localhost:3000/api/recipes/RECIPE_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 错误测试

### 测试1: 未认证访问受保护路由

尝试不带token访问食谱列表：

```bash
curl -X GET http://localhost:3000/api/recipes
```

**预期响应:**
- 状态码: 401
- 错误消息: "访问被拒绝，请提供有效的认证令牌"

---

### 测试2: 注册重复用户名

尝试注册已存在的用户名：

```json
{
  "username": "zhangsan",
  "email": "another@example.com",
  "password": "123456"
}
```

**预期响应:**
- 状态码: 400
- 错误消息: "用户名或邮箱已被使用"

---

### 测试3: 登录错误密码

```json
{
  "username": "zhangsan",
  "password": "wrongpassword"
}
```

**预期响应:**
- 状态码: 401
- 错误消息: "用户名或密码错误"

---

### 测试4: 数据验证错误

尝试创建不完整的食谱：

```json
{
  "title": "测试"
}
```

**预期响应:**
- 状态码: 400
- 错误类型: ValidationError
- 详细的验证错误信息

---

### 测试5: 更新别人的食谱

1. 创建第二个用户账户
2. 用第二个用户的token尝试更新第一个用户的食谱

**预期响应:**
- 状态码: 403
- 错误消息: "您没有权限修改此食谱"

---

## 使用Postman测试

### 设置环境变量

1. 创建新环境 "CulinaryCanvas Local"
2. 添加变量：
   - `baseUrl`: `http://localhost:3000`
   - `token`: (登录后手动设置)

### 测试集合结构

```
CulinaryCanvas API
├── Users
│   ├── Register
│   └── Login (保存token到环境变量)
└── Recipes
    ├── Create Recipe
    ├── Get All Recipes
    ├── Get Single Recipe
    ├── Update Recipe
    └── Delete Recipe
```

### 自动保存token

在Login请求的Tests标签页中添加：

```javascript
// 保存token到环境变量
if (pm.response.code === 200) {
    const jsonData = pm.response.json();
    pm.environment.set("token", jsonData.data.token);
}
```

在需要认证的请求中，Authorization设置为：
```
Bearer {{token}}
```

---

## 完整测试流程示例

```bash
# 1. 注册用户
TOKEN=$(curl -s -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@test.com","password":"123456"}' \
  | grep -o '"token":"[^"]*' | grep -o '[^"]*$')

echo "Token: $TOKEN"

# 2. 创建食谱
RECIPE_ID=$(curl -s -X POST http://localhost:3000/api/recipes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"测试食谱","ingredients":["材料1"],"instructions":"步骤1","prepTime":30}' \
  | grep -o '"_id":"[^"]*' | grep -o '[^"]*$')

echo "Recipe ID: $RECIPE_ID"

# 3. 获取所有食谱
curl -X GET http://localhost:3000/api/recipes \
  -H "Authorization: Bearer $TOKEN"

# 4. 更新食谱
curl -X PUT http://localhost:3000/api/recipes/$RECIPE_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"更新后的食谱"}'

# 5. 删除食谱
curl -X DELETE http://localhost:3000/api/recipes/$RECIPE_ID \
  -H "Authorization: Bearer $TOKEN"
```

---

## 常见问题

### Q: Token失效怎么办？
A: 重新登录获取新的token。默认token有效期为7天。

### Q: 如何查看MongoDB中的数据？
A: 使用MongoDB Compass或命令行：
```bash
mongo
use culinarycanvas
db.users.find()
db.recipes.find()
```

### Q: 如何重置数据库？
A:
```bash
mongo
use culinarycanvas
db.dropDatabase()
```

### Q: 端口被占用怎么办？
A: 修改.env文件中的PORT为其他端口号，如3001

---

## 成功标准

- ✅ 能够成功注册和登录用户
- ✅ 能够使用token访问受保护的路由
- ✅ 能够创建、读取、更新、删除食谱
- ✅ 不能操作其他用户的食谱
- ✅ 所有验证错误都有清晰的错误消息
- ✅ 未认证用户不能访问受保护的路由

祝测试顺利！
