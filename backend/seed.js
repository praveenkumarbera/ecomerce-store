const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

const products = [
  {
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium audio experience with 30-hour battery life and active noise cancellation.',
    price: 2999,
    originalPrice: 3999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    brand: 'SoundMax',
    stock: 50,
    rating: 4.5,
    numReviews: 128,
    isFeatured: true
  },
  {
    name: 'Slim Fit Cotton T-Shirt',
    description: '100% organic cotton, breathable and comfortable for everyday wear.',
    price: 499,
    originalPrice: 799,
    category: 'Clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    brand: 'UrbanWear',
    stock: 200,
    rating: 4.2,
    numReviews: 85,
    isFeatured: true
  },
  {
    name: 'The Art of Programming',
    description: 'A comprehensive guide to modern software development practices.',
    price: 699,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500',
    brand: 'TechPress',
    stock: 75,
    rating: 4.8,
    numReviews: 210,
    isFeatured: false
  },
  {
    name: 'Smart Home Security Camera',
    description: '4K resolution, night vision, motion detection with cloud storage.',
    price: 4999,
    originalPrice: 6499,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500',
    brand: 'SecureCam',
    stock: 30,
    rating: 4.3,
    numReviews: 67,
    isFeatured: true
  },
  {
    name: 'Yoga Mat Pro',
    description: 'Non-slip, eco-friendly yoga mat with alignment lines. 6mm thick.',
    price: 899,
    originalPrice: 1299,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1601925228874-70b0d8c1f9fa?w=500',
    brand: 'FlexFit',
    stock: 100,
    rating: 4.6,
    numReviews: 143,
    isFeatured: true
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Keep drinks cold for 24h or hot for 12h. BPA-free, 32oz.',
    price: 399,
    originalPrice: 599,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
    brand: 'HydroLife',
    stock: 150,
    rating: 4.7,
    numReviews: 290,
    isFeatured: false
  },
  {
    name: 'Luxury Face Serum',
    description: 'Vitamin C and hyaluronic acid blend for radiant, youthful skin.',
    price: 1299,
    originalPrice: 1799,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=500',
    brand: 'GlowLab',
    stock: 80,
    rating: 4.4,
    numReviews: 178,
    isFeatured: true
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit, tactile switches, N-key rollover, USB-C.',
    price: 2499,
    originalPrice: 3299,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
    brand: 'KeyCraft',
    stock: 45,
    rating: 4.5,
    numReviews: 93,
    isFeatured: false
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');
    await Product.deleteMany();
    await User.deleteMany();
    await Product.insertMany(products);
    await User.create({ name: 'Admin User', email: 'admin@store.com', password: 'admin123', isAdmin: true });
    await User.create({ name: 'John Doe', email: 'john@example.com', password: 'john123' });
    console.log('✅ Database seeded!');
    console.log('👤 Admin: admin@store.com / admin123');
    console.log('👤 User:  john@example.com / john123');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
};

seedDB();
