import slugify from 'slugify';
import { CategoryModel, ICategory } from './model.js';

export class CategoryService {
  static async getAllCategories(): Promise<ICategory[]> {
    return await CategoryModel.find().sort({ createdAt: -1 });
  }

  static async getCategoryById(id: string): Promise<ICategory | null> {
    return await CategoryModel.findById(id);
  }



  
  static async createCategory(name: string, description?: string): Promise<ICategory> {
    const slug = slugify(name, { lower: true });
    
    // Check for existing slug to ensure uniqueness
    const existing = await CategoryModel.findOne({ slug });
    if (existing) {
      throw new Error('Category with this name implies a duplicate slug.');
    }

    const category = new CategoryModel({
      name,
      slug,
      description,
    });

    return await category.save();
  }
}
