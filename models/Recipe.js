// models/Recipe.js
// 食谱数据模型

const mongoose = require('mongoose');

// 定义食谱Schema（数据结构）
const recipeSchema = new mongoose.Schema({
  // 食谱标题
  title: {
    type: String,        // 数据类型为字符串
    required: [true, '食谱标题是必填项'],  // 必填字段
    trim: true,          // 自动去除首尾空格
    minlength: [3, '标题至少需要3个字符'],
    maxlength: [100, '标题不能超过100个字符']
  },

  // 食材列表（字符串数组）
  ingredients: {
    type: [String],      // 字符串数组类型
    required: [true, '食材列表是必填项'],
    validate: {
      // 自定义验证器：确保至少有一个食材
      validator: function(array) {
        return array && array.length > 0;
      },
      message: '至少需要添加一个食材'
    }
  },

  // 制作步骤/说明
  instructions: {
    type: String,
    required: [true, '制作步骤是必填项'],
    minlength: [10, '制作步骤至少需要10个字符']
  },

  // 准备时间（单位：分钟）
  prepTime: {
    type: Number,        // 数字类型
    min: [1, '准备时间至少为1分钟'],  // 最小值验证
    max: [1440, '准备时间不能超过1440分钟（24小时）']  // 最大值验证
  },

  // 作者（关联到User模型）
  author: {
    type: mongoose.Schema.Types.ObjectId,  // MongoDB的ObjectId类型
    ref: 'User',         // 引用User模型，建立关联关系
    required: [true, '作者信息是必填项']
  }
}, {
  // Schema选项
  timestamps: true  // 自动添加createdAt（创建时间）和updatedAt（更新时间）字段
});

// 创建索引：提高根据作者查询的性能
recipeSchema.index({ author: 1 });

// 导出Recipe模型
module.exports = mongoose.model('Recipe', recipeSchema);
