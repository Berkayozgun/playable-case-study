import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { faker } from '@faker-js/faker';

import User from './models/User.js';
import Product from './models/Product.js';

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log('MongoDB Connected...');

    await User.deleteMany({});
    await Product.deleteMany({});

    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: await bcrypt.hash('123456', 10),
      role: 'admin',
    });

    await adminUser.save();
    console.log('Admin user created');

    const products = [];
    for (let i = 0; i < 30; i++) {
      products.push({
        name: faker.commerce.productName(),
        description: faker.commerce.productDescription(),
        price: faker.commerce.price({ min: 10, max: 1000, dec: 2 }),
        imageUrl: faker.image.url(),
        category: faker.commerce.department(),
        stock: faker.number.int({ min: 0, max: 100 }),
      });
    }

    await Product.insertMany(products);
    console.log('30 products created');

    console.log('Data seeded successfully!');
    mongoose.connection.close();
  } catch (error) {
    console.error(`Error seeding data: ${error}`);
    process.exit(1);
  }
};

seedDB();
