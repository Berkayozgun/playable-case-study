const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const updateAdmin = async () => {
    const client = new MongoClient(process.env.MONGO_URI);
    try {
        await client.connect();
        console.log('MongoDB Connected');

        const newPassword = 'admin123';
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        const db = client.db();
        const result = await db.collection('users').updateOne(
            { email: 'admin@example.com' },
            {
                $set: {
                    role: 'admin',
                    password: hashedPassword
                }
            }
        );

        if (result.matchedCount > 0) {
            console.log('✓ Admin user updated successfully!');
            console.log('-----------------------------------');
            console.log('Email: admin@example.com');
            console.log('Password: admin123');
            console.log('Role: admin');
            console.log('-----------------------------------');
        } else {
            console.log('✗ User not found with email: admin@example.com');
            console.log('Creating new admin user...');

            await db.collection('users').insertOne({
                name: 'Admin User',
                email: 'admin@example.com',
                password: hashedPassword,
                role: 'admin',
                createdAt: new Date(),
                updatedAt: new Date()
            });

            console.log('✓ Admin user created successfully!');
            console.log('-----------------------------------');
            console.log('Email: admin@example.com');
            console.log('Password: admin123');
            console.log('Role: admin');
            console.log('-----------------------------------');
        }
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await client.close();
        process.exit(0);
    }
};

updateAdmin();
