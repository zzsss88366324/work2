// routes/userRoutes.js
// 用户相关的路由配置

const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/userController');

// POST /api/users/register - 用户注册
// 公开路由，不需要认证
router.post('/register', register);

// POST /api/users/login - 用户登录
// 公开路由，不需要认证
router.post('/login', login);

// 导出路由
module.exports = router;
