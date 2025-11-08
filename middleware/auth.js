// middleware/auth.js
// JWT认证中间件 - 用于保护需要登录才能访问的路由

const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 认证中间件函数
const auth = async (req, res, next) => {
  try {
    // 1. 从请求头中获取token
    // Authorization头的格式通常是: "Bearer <token>"
    const authHeader = req.headers.authorization;

    // 检查是否提供了Authorization头
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: '访问被拒绝，请提供有效的认证令牌'
      });
    }

    // 从"Bearer <token>"中提取token部分
    const token = authHeader.split(' ')[1];

    // 2. 验证token是否有效
    let decoded;
    try {
      // 使用JWT_SECRET验证并解码token
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      // 如果token无效或已过期
      return res.status(401).json({
        success: false,
        message: '无效或过期的认证令牌'
      });
    }

    // 3. 根据token中的用户ID查找用户
    // decoded.id 是我们在生成token时放入payload的用户ID
    const user = await User.findById(decoded.id).select('-password');

    // 如果用户不存在（可能已被删除）
    if (!user) {
      return res.status(401).json({
        success: false,
        message: '该用户不存在'
      });
    }

    // 4. 将用户信息附加到请求对象上
    // 这样后续的路由处理函数就可以通过req.user访问当前登录用户的信息
    req.user = user;

    // 5. 调用next()继续执行下一个中间件或路由处理函数
    next();
  } catch (error) {
    // 将错误传递给错误处理中间件
    next(error);
  }
};

// 导出认证中间件
module.exports = auth;
