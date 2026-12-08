import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Category from '../models/Category.js';
import Project from '../models/Project.js';

const CATEGORIES = [
  {
    name: 'Political Creative Design',
    slug: 'political',
    description:
      'Impactful campaign visuals, leadership posters, rally graphics, and public outreach creatives.',
    icon: 'Megaphone',
    order: 1,
    projectTitleBase: 'Political Campaign Creative',
    featuredFirst: true,
  },
  {
    name: 'Creative Thumbnail Design',
    slug: 'thumbnails',
    description:
      'High-contrast, click-worthy thumbnails crafted for visual storytelling and retention.',
    icon: 'Image',
    order: 2,
    projectTitleBase: 'Creative Thumbnail Design',
    featuredFirst: false,
  },
  {
    name: 'Brand Identity & Branding',
    slug: 'branding',
    description:
      'Cohesive visual identities, logos, typography systems, and brand guidelines built to stand out.',
    icon: 'Layers',
    order: 3,
    projectTitleBase: 'Brand Identity System',
    featuredFirst: true,
  },
  {
    name: 'Social Media Post Design',
    slug: 'social-media',
    description:
      'Scroll-stopping carousels, feed visuals, and story layouts tailored for digital engagement.',
    icon: 'Share2',
    order: 4,
    projectTitleBase: 'Social Media Creative',
    featuredFirst: false,
  },
  {
    name: 'Meta Ads Creative Design',
    slug: 'meta-ads',
    description:
      'Conversion-focused static and motion ad creatives engineered for Meta campaign performance.',
    icon: 'Target',
    order: 5,
    projectTitleBase: 'Meta Ads Creative',
    featuredFirst: true,
  },
  {
    name: 'Motion Graphics & Animation',
    slug: 'motion-graphics',
    description:
      'Dynamic 2D animation, kinetic typography, title sequences, and visual storytelling in motion.',
    icon: 'Film',
    order: 6,
    projectTitleBase: 'Motion Graphics Sequence',
    featuredFirst: true,
  },
  {
    name: 'Motion Poster Design',
    slug: 'motion-posters',
    description:
      'Animated key art and atmospheric motion posters that bring announcements and releases to life.',
    icon: 'Sparkles',
    order: 7,
    projectTitleBase: 'Motion Poster Visual',
    featuredFirst: true,
  },
  {
    name: 'Cinematic Graphic Design',
    slug: 'cinematic',
    description:
      'Moody, dramatic key visuals, poster art, and filmic compositions with depth and atmosphere.',
    icon: 'Clapperboard',
    order: 8,
    projectTitleBase: 'Cinematic Graphic Visual',
    featuredFirst: true,
  },
];

function buildProjectsForCategory(categoryDoc, meta) {
  return [1, 2, 3].map((num) => {
    const padded = String(num).padStart(2, '0');
    const slug = `${meta.slug}-project-${padded}`;
    const title = `${meta.projectTitleBase} ${padded}`;
    const thumbnailUrl = `https://picsum.photos/seed/${slug}/800/600`;

    return {
      title,
      slug,
      category: categoryDoc._id,
      description: `Placeholder showcase entry for ${meta.name}. Crafted with a focus on bold visual hierarchy, atmospheric contrast, and purposeful storytelling.`,
      year: 2025,
      client: '',
      mediaType: 'image',
      mediaUrl: thumbnailUrl,
      thumbnailUrl,
      gallery: [
        `https://picsum.photos/seed/${slug}-frame-1/800/600`,
        `https://picsum.photos/seed/${slug}-frame-2/800/600`,
      ],
      featured: num === 1 && meta.featuredFirst,
      order: num,
    };
  });
}

async function seedDatabase() {
  try {
    await connectDB({ throwOnError: true });

    await Project.deleteMany({});
    await Category.deleteMany({});

    const insertedCategories = await Category.insertMany(
      CATEGORIES.map(({ projectTitleBase, featuredFirst, ...category }) => category),
    );

    const categoryBySlug = new Map(insertedCategories.map((cat) => [cat.slug, cat]));

    const projectPayload = CATEGORIES.flatMap((meta) => {
      const categoryDoc = categoryBySlug.get(meta.slug);
      return buildProjectsForCategory(categoryDoc, meta);
    });

    const insertedProjects = await Project.insertMany(projectPayload);
    const featuredCount = insertedProjects.filter((item) => item.featured).length;

    console.log(
      `Seeded ${insertedCategories.length} categories and ${insertedProjects.length} projects (${featuredCount} featured).`,
    );
  } catch (error) {
    console.error(`Seed failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedDatabase();
