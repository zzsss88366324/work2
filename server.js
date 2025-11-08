// server.js
// 应用程序主入口文件

// 1. 导入必要的模块
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

// 2. 加载环境变量
// 从.env文件中读取环境变量
dotenv.config();

// 3. 连接数据库
connectDB();

// 4. 创建Express应用实例
const app = express();

// 5. 中间件配置
// 解析JSON格式的请求体
app.use(express.json());
// 解析URL编码的请求体
app.use(express.urlencoded({ extended: true }));

// 6. 路由配置
// 导入路由
const userRoutes = require('./routes/userRoutes');
const recipeRoutes = require('./routes/recipeRoutes');

// 注册路由
// 所有用户相关的路由都以 /api/users 开头
app.use('/api/users', userRoutes);
// 所有食谱相关的路由都以 /api/recipes 开头
app.use('/api/recipes', recipeRoutes);

// 7. 根路由 - API信息
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '欢迎使用 CulinaryCanvas API',
    version: '1.0.0',
    endpoints: {
      users: {
        register: 'POST /api/users/register',
        login: 'POST /api/users/login'
      },
      recipes: {
        create: 'POST /api/recipes',
        getAll: 'GET /api/recipes',
        getOne: 'GET /api/recipes/:id',
        update: 'PUT /api/recipes/:id',
        delete: 'DELETE /api/recipes/:id'
      }
    },
    documentation: '请查看 README.md 了解更多信息'
  });
});

// 8. 处理404错误 - 未找到的路由
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `未找到路由: ${req.method} ${req.originalUrl}`
  });
});

// 9. 错误处理中间件
// 必须放在所有路由之后
app.use(errorHandler);

// 10. 启动服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🚀 服务器运行在端口 ${PORT}`);
  console.log(`📍 本地访问地址: http://localhost:${PORT}`);
  console.log(`🌍 环境: ${process.env.NODE_ENV || 'development'}\n`);
});

// 11. 处理未捕获的Promise拒绝
process.on('unhandledRejection', (err) => {
  console.error('未处理的Promise拒绝:', err);
  // 关闭服务器并退出进程
  server.close(() => process.exit(1));
});
