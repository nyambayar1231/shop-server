export const typeDefs = `#graphql
  type Category {
    _id: ID!
    name: String!
    slug: String!
    description: String
    createdAt: String
    updatedAt: String
  }

  type Query {
    categories: [Category]
    category(_id: ID!): Category
  }

  type Mutation {
    createCategory(name: String!, description: String): Category
  }
`;
