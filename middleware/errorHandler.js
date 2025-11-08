// middleware/errorHandler.js
// 集中式错误处理中间件 - 统一处理应用中的所有错误

// 主错误处理中间件
const errorHandler = (err, req, res, next) => {
  // 复制错误对象
  let error = { ...err };
  error.message = err.message;

  // 在开发环境下打印完整的错误堆栈信息
  if (process.env.NODE_ENV === 'development') {
    console.error('错误详情:', err);
  }

  // 1. Mongoose验证错误（ValidationError）
  // 当数据不符合Schema中定义的验证规则时触发
  if (err.name === 'ValidationError') {
    // 提取所有验证错误信息
    const messages = Object.values(err.errors).map(error => error.message);
    error.message = messages.join(', ');
    return res.status(400).json({
      success: false,
      error: 'ValidationError',
      message: error.message,
      details: messages
    });
  }

  // 2. Mongoose重复键错误（Duplicate Key Error）
  // 当尝试插入重复的唯一字段值时触发（如重复的用户名或邮箱）
  if (err.code === 11000) {
    // 提取重复的字段名
    const field = Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    error.message = `${field}「${value}」已存在，请使用其他值`;
    return res.status(400).json({
      success: false,
      error: 'DuplicateKeyError',
      message: error.message,
      field: field
    });
  }

  // 3. Mongoose CastError
  // 当提供的ID格式不正确时触发（如无效的ObjectId）
  if (err.name === 'CastError') {
    error.message = `无效的${err.path}: ${err.value}`;
    return res.status(400).json({
      success: false,
      error: 'CastError',
      message: error.message
    });
  }

  // 4. JWT错误
  // JsonWebTokenError: token格式错误
  if (err.name === 'JsonWebTokenError') {
    error.message = '无效的认证令牌';
    return res.status(401).json({
      success: false,
      error: 'JsonWebTokenError',
      message: error.message
    });
  }

  // TokenExpiredError: token已过期
  if (err.name === 'TokenExpiredError') {
    error.message = '认证令牌已过期，请重新登录';
    return res.status(401).json({
      success: false,
      error: 'TokenExpiredError',
      message: error.message
    });
  }

  // 5. 默认错误处理
  // 如果没有匹配上面的特定错误类型，返回通用错误信息
  const statusCode = err.statusCode || 500;
  const message = error.message || '服务器内部错误';

  res.status(statusCode).json({
    success: false,
    error: err.name || 'ServerError',
    message: message,
    // 在开发环境下返回错误堆栈，便于调试
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

// 导出错误处理中间件
module.exports = errorHandler;
