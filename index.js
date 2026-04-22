const { MongoClient } = require('mongodb');

// Connection URL
const url = 'mongodb://localhost:27017'; // Adjust if needed
const client = new MongoClient(url);

// Database Name
const dbName = 'mydatabase';

async function main() {
  // Use connect method to connect to the server
  await client.connect();
  console.log('Connected successfully to server');

  const db = client.db(dbName);

  // Create collection
  await db.createCollection("products");

  // Insert documents
  const insertResult = await db.collection('products').insertMany([
	{ name: "Laptop", category: "Electronics", price: 1200, tags: ["new", "featured"] },
	{ name: "Smartphone", category: "Electronics", price: 800, tags: ["popular", "sale"] },
	{ name: "T-shirt", category: "Clothing", price: 25, tags: ["new", "discount"] },
	{ name: "Jeans", category: "Clothing", price: 75, tags: ["popular"] },
	{ name: "Coffee Maker", category: "Appliances", price: 100, tags: ["new"] },
	{ name: "Blender", category: "Appliances", price: 50, tags: ["sale"] },
	{ name: "Tablet", category: "Electronics", price: 300, tags: ["featured"] },
	{ name: "Dress", category: "Clothing", price: 60, tags: ["discount"] },
	{ name: "Microwave", category: "Appliances", price: 150, tags: ["popular"] },
	{ name: "Headphones", category: "Electronics", price: 120, tags: ["new", "sale"] }
  ]);
  console.log('Inserted documents =>', insertResult);

  return 'done.';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());