import Category from '../models/Category.js';

export async function getCategories(_req, res) {
  const categories = await Category.find().sort({ order: 1, createdAt: 1 }).lean();

  res.json({
    success: true,
    data: categories,
  });
}
