export const typeDefs = `#graphql
  type Product {
    _id: ID!
    name: String!
    description: String
    price: Float!
    category: Category
    createdAt: String
    updatedAt: String
  }

  type Query {
    products: [Product]
    product(_id: ID!): Product
  }

  type Mutation {
    createProduct(name: String!, description: String,code: String!, price: Float!, category: ID!): Product
  }
`;
