// config/database.js
// 数据库连接配置

const mongoose = require('mongoose');

// 连接MongoDB数据库的函数
const connectDB = async () => {
  try {
    // 使用mongoose连接MongoDB
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`✅ MongoDB连接成功: ${conn.connection.host}`);
    console.log(`📊 数据库名称: ${conn.connection.name}`);
  } catch (error) {
    // 如果连接失败，打印错误并退出进程
    console.error(`❌ MongoDB连接失败: ${error.message}`);
    process.exit(1);  // 退出进程，状态码1表示失败
  }
};

// 导出连接函数
module.exports = connectDB;
