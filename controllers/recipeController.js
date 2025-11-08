// controllers/recipeController.js
// 食谱CRUD控制器 - 处理食谱的创建、读取、更新和删除

const Recipe = require('../models/Recipe');

// 创建新食谱
// POST /api/recipes
// 需要认证
exports.createRecipe = async (req, res, next) => {
  try {
    // 从请求体中获取食谱数据
    const { title, ingredients, instructions, prepTime } = req.body;

    // 创建新食谱，将当前登录用户设置为作者
    // req.user是通过auth中间件设置的当前登录用户信息
    const recipe = await Recipe.create({
      title,
      ingredients,
      instructions,
      prepTime,
      author: req.user._id  // 设置当前用户为作者
    });

    // 填充作者信息（populate）- 用User文档替换author的ObjectId
    await recipe.populate('author', 'username email');

    // 返回成功响应
    res.status(201).json({
      success: true,
      message: '食谱创建成功',
      data: recipe
    });
  } catch (error) {
    // 将错误传递给错误处理中间件
    next(error);
  }
};

// 获取当前用户的所有食谱
// GET /api/recipes
// 需要认证
exports.getRecipes = async (req, res, next) => {
  try {
    // 查询属于当前登录用户的所有食谱
    const recipes = await Recipe.find({ author: req.user._id })
      .populate('author', 'username email')  // 填充作者信息，只返回用户名和邮箱
      .sort({ createdAt: -1 });  // 按创建时间倒序排列（最新的在前）

    // 返回成功响应
    res.status(200).json({
      success: true,
      count: recipes.length,  // 返回食谱总数
      data: recipes
    });
  } catch (error) {
    // 将错误传递给错误处理中间件
    next(error);
  }
};

// 根据ID获取单个食谱
// GET /api/recipes/:id
// 需要认证
exports.getRecipeById = async (req, res, next) => {
  try {
    // 根据ID查找食谱
    const recipe = await Recipe.findById(req.params.id)
      .populate('author', 'username email');

    // 如果食谱不存在
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: '未找到该食谱'
      });
    }

    // 检查当前用户是否是该食谱的作者（授权检查）
    if (recipe.author._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: '您没有权限访问此食谱'
      });
    }

    // 返回食谱数据
    res.status(200).json({
      success: true,
      data: recipe
    });
  } catch (error) {
    // 将错误传递给错误处理中间件
    next(error);
  }
};

// 更新食谱
// PUT /api/recipes/:id
// 需要认证，且只能更新自己的食谱
exports.updateRecipe = async (req, res, next) => {
  try {
    // 先查找食谱
    let recipe = await Recipe.findById(req.params.id);

    // 如果食谱不存在
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: '未找到该食谱'
      });
    }

    // 授权检查：确保当前用户是该食谱的作者
    // 将ObjectId转换为字符串进行比较
    if (recipe.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: '您没有权限修改此食谱'
      });
    }

    // 更新食谱
    // findByIdAndUpdate的第二个参数是更新的数据
    // new: true 表示返回更新后的文档
    // runValidators: true 表示运行Schema中定义的验证器
    recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,           // 返回更新后的文档
        runValidators: true  // 运行验证器
      }
    ).populate('author', 'username email');

    // 返回更新后的食谱
    res.status(200).json({
      success: true,
      message: '食谱更新成功',
      data: recipe
    });
  } catch (error) {
    // 将错误传递给错误处理中间件
    next(error);
  }
};

// 删除食谱
// DELETE /api/recipes/:id
// 需要认证，且只能删除自己的食谱
exports.deleteRecipe = async (req, res, next) => {
  try {
    // 查找食谱
    const recipe = await Recipe.findById(req.params.id);

    // 如果食谱不存在
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: '未找到该食谱'
      });
    }

    // 授权检查：确保当前用户是该食谱的作者
    if (recipe.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: '您没有权限删除此食谱'
      });
    }

    // 删除食谱
    await Recipe.findByIdAndDelete(req.params.id);

    // 返回成功响应（204表示成功但无返回内容）
    res.status(200).json({
      success: true,
      message: '食谱删除成功',
      data: null
    });
  } catch (error) {
    // 将错误传递给错误处理中间件
    next(error);
  }
};
