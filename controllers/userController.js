// controllers/userController.js
// 用户认证控制器 - 处理用户注册和登录

const User = require('../models/User');
const jwt = require('jsonwebtoken');

// 生成JWT令牌的辅助函数
const generateToken = (userId) => {
  // 使用用户ID作为payload，用环境变量中的密钥进行签名
  return jwt.sign(
    { id: userId },                    // JWT的payload（有效负载）
    process.env.JWT_SECRET,            // 密钥（从环境变量获取）
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }  // 过期时间，默认7天
  );
};

// 用户注册控制器
// POST /api/users/register
exports.register = async (req, res, next) => {
  try {
    // 从请求体中获取用户提交的数据
    const { username, email, password } = req.body;

    // 检查用户名是否已存在
    const existingUser = await User.findOne({
      $or: [{ username }, { email }]  // 查询用户名或邮箱是否已存在
    });

    if (existingUser) {
      // 如果用户已存在，返回400错误
      return res.status(400).json({
        success: false,
        message: '用户名或邮箱已被使用'
      });
    }

    // 创建新用户（密码会在User模型的pre-save钩子中自动加密）
    const user = await User.create({
      username,
      email,
      password
    });

    // 为新用户生成JWT令牌
    const token = generateToken(user._id);

    // 返回成功响应
    res.status(201).json({
      success: true,
      message: '注册成功',
      data: {
        user: {
          id: user._id,
          username: user.username,
          email: user.email
        },
        token  // 返回JWT令牌，客户端需要保存此令牌用于后续请求
      }
    });
  } catch (error) {
    // 将错误传递给错误处理中间件
    next(error);
  }
};

// 用户登录控制器
// POST /api/users/login
exports.login = async (req, res, next) => {
  try {
    // 从请求体中获取登录凭证
    const { username, password } = req.body;

    // 验证必填字段
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: '请提供用户名和密码'
      });
    }

    // 查找用户（明确选择password字段，因为默认查询不包含密码）
    const user = await User.findOne({ username }).select('+password');

    // 如果用户不存在
    if (!user) {
      return res.status(401).json({
        success: false,
        message: '用户名或密码错误'
      });
    }

    // 验证密码（使用User模型中定义的comparePassword方法）
    const isPasswordCorrect = await user.comparePassword(password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: '用户名或密码错误'
      });
    }

    // 生成JWT令牌
    const token = generateToken(user._id);

    // 返回成功响应
    res.status(200).json({
      success: true,
      message: '登录成功',
      data: {
        user: {
          id: user._id,
          username: user.username,
          email: user.email
        },
        token  // 返回JWT令牌供客户端使用
      }
    });
  } catch (error) {
    // 将错误传递给错误处理中间件
    next(error);
  }
};
