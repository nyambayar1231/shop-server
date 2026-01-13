import type { IProduct } from './model.js';
import { ProductService } from './service.js';

export const resolvers = {
  Query: {
    products: async () => {
      return await ProductService.getAllProducts();
    },
    product: async (_: any, args: { id: string }) => {
      return await ProductService.getProductById(args.id);
    },
  },
  Mutation: {
    createProduct: async (_: any, args: IProduct) => {
      return await ProductService.createProduct(args);
    },
  },
};
