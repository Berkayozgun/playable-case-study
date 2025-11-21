// Simple script to update user role to admin
// Run with: node -e "..." from command line

const { MongoClient } = require('mongodb');
require('dotenv').config();

const updateAdmin = async () => {
    const client = new MongoClient(process.env.MONGO_URI);
    try {
        await client.connect();
        console.log('MongoDB Connected');

        const db = client.db();
        const result = await db.collection('users').updateOne(
            { email: 'admin@example.com' },
            { $set: { role: 'admin' } }
        );

        if (result.matchedCount > 0) {
            console.log('✓ User role updated to admin');
            console.log('-----------------------------------');
            console.log('Email: admin@example.com');
            console.log('Password: (use your existing password)');
            console.log('-----------------------------------');
        } else {
            console.log('✗ User not found');
        }
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await client.close();
    }
};

updateAdmin();
