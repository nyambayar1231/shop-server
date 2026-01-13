import { CategoryService } from './service.js';

export const resolvers = {
  Query: {
    categories: async () => {
      return await CategoryService.getAllCategories();
    },
    category: async (_: any, args: { id: string }) => {
      return await CategoryService.getCategoryById(args.id);
    },
  },
  Mutation: {
    createCategory: async (_: any, args: { name: string; description?: string }) => {
      return await CategoryService.createCategory(args.name, args.description);
    },
  },
};
