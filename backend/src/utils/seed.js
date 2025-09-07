import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Museum from '../models/museum.model.js'; // Adjust path if needed
import Package from '../models/museum.model.js';// Adjust path if needed

// --- COPY YOUR DATA ARRAYS HERE ---
// (I'm using a shortened version for this example)
const packagesData = [
  { _id: "pkg_vic_1", name: "Indian Entry", price: 20, duration: "Full Day" },
  { _id: "pkg_vic_2", name: "Foreigner Entry", price: 200, duration: "Full Day" },
  { _id: "pkg_sci_1", name: "General Entry", price: 60, duration: "Full Day" },
  // ... all other packages
];

const museumsData = [
  {
    _id: "mus_01", name: "Victoria Memorial", description: "...",
    location: { /* ... */ }, packages: ["pkg_vic_1", "pkg_vic_2"],
    // ... rest of Victoria Memorial data
  },
  {
    _id: "mus_02", name: "Science City", description: "...",
    location: { /* ... */ }, packages: ["pkg_sci_1"],
    // ... rest of Science City data
  },
  // ... all other museums
];
// ------------------------------------


dotenv.config(); // Load environment variables from .env file

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');

    // 1. Clear existing data
    console.log('Clearing old data...');
    await Package.deleteMany({});
    await Museum.deleteMany({});

    // 2. Insert packages and get their new, real _id's
    console.log('Inserting packages...');
    const insertedPackages = await Package.insertMany(packagesData.map(({_id, ...rest}) => rest));
    
    // 3. Create a map of old placeholder IDs to new real MongoDB IDs
    const packageIdMap = {};
    packagesData.forEach((pkg, index) => {
      packageIdMap[pkg._id] = insertedPackages[index]._id;
    });

    // 4. Transform museum data to use the new, real package IDs
    const transformedMuseums = museumsData.map(museum => {
      const newPackageIds = museum.packages.map(oldId => packageIdMap[oldId]);
      const { _id, ...rest } = museum; // Remove old placeholder _id
      return {
        ...rest,
        packages: newPackageIds
      };
    });

    // 5. Insert the transformed museums
    console.log('Inserting museums...');
    await Museum.insertMany(transformedMuseums);

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    mongoose.disconnect();
    console.log('MongoDB Disconnected.');
  }
};

seedDatabase();