import { startStandaloneServer } from '@apollo/server/standalone';
import { ApolloServer } from '@apollo/server';
import { connectDatabase,  } from './config/index.js';
import { typeDefs as categoryTypeDefs, resolvers as categoryResolvers } from './modules/categories/index.js';
import mongoose from 'mongoose';

// Mock config for testing if needed, or use .env
// Ensure we use a different port or allow it to fail if port is taken
const TEST_PORT = 4001;

async function verify() {
  console.log('🧪 Starting Verification...');

  // Setup Server Logic (similar to index.ts)
  const typeDefs = `#graphql
    ${categoryTypeDefs}
  `;
  const resolvers = {
    Query: { ...categoryResolvers.Query },
    Mutation: { ...categoryResolvers.Mutation },
  };

  await connectDatabase();

  // Cleanup before tests
  if (mongoose.connection.db) {
    await mongoose.connection.db.collection('categories').deleteMany({});
    console.log('🧹 Cleared Categories collection');
  }
  
  const server = new ApolloServer({ typeDefs, resolvers });
  const { url } = await startStandaloneServer(server, { listen: { port: TEST_PORT } });
  console.log(`🚀 Test Server running at ${url}`);

  try {
    // 1. Create Category
    console.log('👉 Testing CreateCategory Mutation...');
    const createRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `
          mutation {
            createCategory(name: "Цар таваг", description: "Mongolian plate") {
              id
              name
              slug
            }
          }
        `,
      }),
    });
    const createData = await createRes.json() as any;
    console.log('Create Result:', JSON.stringify(createData, null, 2));

    if (createData.errors) throw new Error('Create Mutation Failed');
    // slugify default transliteration for "Цар таваг" is usually "tsar-tavag" or "car-tavag" depending on locale, 
    // but slugify handles it by default. Let's check it's not "-".
    if (!createData.data.createCategory.slug || createData.data.createCategory.slug === '-') {
       throw new Error(`Invalid slug generated: ${createData.data.createCategory.slug}`);
    }

    // 2. Fetch Categories
    console.log('👉 Testing GetCategories Query...');
    const fetchRes = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `
          query {
            categories {
              id
              name
              slug
            }
          }
        `,
      }),
    });
    const fetchData = await fetchRes.json() as any;
    console.log('Fetch Result:', JSON.stringify(fetchData, null, 2));

    if (fetchData.errors) throw new Error('Fetch Query Failed');
    if (!fetchData.data.categories.length) throw new Error('No categories found');

    console.log('✅ Verification Successful!');
  } catch (err) {
    console.error('❌ Verification Failed:', err);
    process.exit(1);
  } finally {
    // Cleanup
    await mongoose.disconnect();
    await server.stop();
    process.exit(0);
  }
}

verify();
