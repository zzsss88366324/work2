// models/User.js
// 用户数据模型

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// 定义用户Schema（数据结构）
const userSchema = new mongoose.Schema({
  // 用户名字段
  username: {
    type: String,        // 数据类型为字符串
    required: [true, '用户名是必填项'],  // 必填，如果未提供则显示错误信息
    unique: true,        // 唯一性约束，不允许重复的用户名
    trim: true,          // 自动去除首尾空格
    minlength: [3, '用户名至少需要3个字符'],  // 最小长度验证
    maxlength: [30, '用户名不能超过30个字符']  // 最大长度验证
  },

  // 邮箱字段
  email: {
    type: String,
    required: [true, '邮箱是必填项'],
    unique: true,
    trim: true,
    lowercase: true,     // 自动转换为小写
    // 使用正则表达式验证邮箱格式
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, '请提供有效的邮箱地址']
  },

  // 密码字段
  password: {
    type: String,
    required: [true, '密码是必填项'],
    minlength: [6, '密码至少需要6个字符']
  }
}, {
  // Schema选项
  timestamps: true  // 自动添加createdAt和updatedAt时间戳字段
});

// Pre-save钩子：在保存用户之前执行
// 用于在密码被修改时自动加密密码
userSchema.pre('save', async function(next) {
  // 如果密码字段没有被修改，直接跳过
  if (!this.isModified('password')) {
    return next();
  }

  try {
    // 生成salt（盐值）用于加密，10是加密强度
    const salt = await bcrypt.genSalt(10);
    // 使用bcrypt加密密码
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// 实例方法：比较输入的密码和数据库中加密的密码
// 用于登录时验证密码
userSchema.methods.comparePassword = async function(candidatePassword) {
  // 使用bcrypt比较明文密码和加密密码
  return await bcrypt.compare(candidatePassword, this.password);
};

// 实例方法：返回用户对象的安全版本（不包含密码）
// 用于向客户端返回用户信息时
userSchema.methods.toJSON = function() {
  const userObject = this.toObject();
  delete userObject.password;  // 删除密码字段
  return userObject;
};

// 导出User模型
module.exports = mongoose.model('User', userSchema);
