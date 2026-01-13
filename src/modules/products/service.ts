import slugify from 'slugify';
import { ProductModel, IProduct } from './model.js';
import { CategoryModel } from '../categories/model.js';

export class ProductService {
  static async getAllProducts(): Promise<IProduct[]> {
    const categories = await ProductModel.find()
      .populate('category')
      .sort({ createdAt: -1 });

    console.log(categories);

    return categories;
  }

  static async getProductById(id: string): Promise<IProduct | null> {
    return await ProductModel.findById(id);
  }

  static async createProduct(args: IProduct) {
    // Check for existing slug to ensure uniqueness
    const existing = await ProductModel.findOne({ name: args.name });
    if (existing) {
      throw new Error('Product with this name already exists.');
    }
    const product = new ProductModel({
      name: args.name,
      description: args.description,
      price: args.price,
      category: args.category,
      code: args.code,
    });
    return await product.save();
  }
}
