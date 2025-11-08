// routes/recipeRoutes.js
// 食谱相关的路由配置

const express = require('express');
const router = express.Router();
const {
  createRecipe,
  getRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe
} = require('../controllers/recipeController');
const auth = require('../middleware/auth');

// 所有食谱路由都需要认证
// 使用auth中间件保护所有路由

// POST /api/recipes - 创建新食谱
// 需要认证：是
router.post('/', auth, createRecipe);

// GET /api/recipes - 获取当前用户的所有食谱
// 需要认证：是
router.get('/', auth, getRecipes);

// GET /api/recipes/:id - 根据ID获取单个食谱
// 需要认证：是
router.get('/:id', auth, getRecipeById);

// PUT /api/recipes/:id - 更新食谱
// 需要认证：是
// 授权：只能更新自己的食谱（在控制器中检查）
router.put('/:id', auth, updateRecipe);

// DELETE /api/recipes/:id - 删除食谱
// 需要认证：是
// 授权：只能删除自己的食谱（在控制器中检查）
router.delete('/:id', auth, deleteRecipe);

// 导出路由
module.exports = router;
