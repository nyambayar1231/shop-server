import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { connectDatabase, config } from './config/index.js';
import {
  typeDefs as categoryTypeDefs,
  resolvers as categoryResolvers,
} from './modules/categories/index.js';
import {
  typeDefs as productTypeDefs,
  resolvers as productResolvers,
} from './modules/products/index.js';

import { logger } from './core/index.js';

// Combine typeDefs and resolvers
// In a real app, you might use a merge utility (e.g. @graphql-tools/merge)
const typeDefs = `#graphql
  ${categoryTypeDefs}
  ${productTypeDefs}
`;

const resolvers = {
  Query: {
    ...categoryResolvers.Query,
    ...productResolvers.Query,
  },
  Mutation: {
    ...categoryResolvers.Mutation,
    ...productResolvers.Mutation,
  },
};

const main = async () => {
  // 1. Connect to Database
  await connectDatabase();

  // 2. Init Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  // 3. Start Server
  const { url } = await startStandaloneServer(server, {
    listen: { port: Number(config.port) },
  });

  logger.info(`🚀  Server ready at: ${url}`);
};

main().catch((err) => {
  logger.error('Failed to start server:', err);
});
