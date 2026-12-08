import Category from '../models/Category.js';
import Project from '../models/Project.js';

export async function getProjects(req, res) {
  const { category, featured, limit } = req.query;
  const filter = {};

  if (category) {
    const categoryDoc = await Category.findOne({ slug: String(category).toLowerCase().trim() })
      .select('_id')
      .lean();

    if (!categoryDoc) {
      return res.json({
        success: true,
        data: [],
      });
    }

    filter.category = categoryDoc._id;
  }

  if (featured !== undefined) {
    if (featured === 'true') {
      filter.featured = true;
    } else if (featured === 'false') {
      filter.featured = false;
    }
  }

  let query = Project.find(filter)
    .populate('category', 'name slug icon')
    .sort({ order: 1, createdAt: -1 });

  if (limit !== undefined && limit !== '') {
    const parsedLimit = Number.parseInt(String(limit), 10);
    if (Number.isNaN(parsedLimit) || parsedLimit < 1) {
      const error = new Error('Invalid limit query parameter; must be a positive integer.');
      error.statusCode = 400;
      throw error;
    }
    query = query.limit(Math.min(parsedLimit, 100));
  }

  const projects = await query.lean();

  res.json({
    success: true,
    data: projects,
  });
}

export async function getProjectBySlug(req, res) {
  const slug = String(req.params.slug || '').toLowerCase().trim();

  const project = await Project.findOne({ slug })
    .populate('category', 'name slug description icon')
    .lean();

  if (!project) {
    return res.status(404).json({
      success: false,
      message: 'Project not found',
    });
  }

  let prev = null;
  let next = null;

  if (project.category?._id) {
    const siblings = await Project.find({ category: project.category._id })
      .select('slug title')
      .sort({ order: 1, createdAt: -1 })
      .lean();

    const currentIndex = siblings.findIndex((item) => item.slug === project.slug);
    if (currentIndex > 0) {
      prev = {
        slug: siblings[currentIndex - 1].slug,
        title: siblings[currentIndex - 1].title,
      };
    }
    if (currentIndex !== -1 && currentIndex < siblings.length - 1) {
      next = {
        slug: siblings[currentIndex + 1].slug,
        title: siblings[currentIndex + 1].title,
      };
    }
  }

  res.json({
    success: true,
    data: {
      ...project,
      prev,
      next,
    },
  });
}
