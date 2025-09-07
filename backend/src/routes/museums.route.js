import express from 'express';
import Museum from '../models/museum.model.js';
import upload, { uploadToCloudinary } from '../config/cloudinary.js';

const router = express.Router();

// GET all museums
router.get('/', async (req, res) => {
  try {
    const museums = await Museum.find({ isActive: true }).sort({ createdAt: -1 });
    res.status(200).json(museums);
  } catch (error) {
    console.error('Error fetching museums:', error);
    res.status(500).json({ message: 'Error fetching museums', error: error.message });
  }
});

// GET museums by city (must come before /:id route)
router.get('/city/:city', async (req, res) => {
  try {
    const museums = await Museum.find({ 
      'location.city': new RegExp(req.params.city, 'i'),
      isActive: true 
    }).sort({ createdAt: -1 });
    res.status(200).json(museums);
  } catch (error) {
    console.error('Error fetching museums by city:', error);
    res.status(500).json({ message: 'Error fetching museums by city', error: error.message });
  }
});

// GET museum by ID
router.get('/:id', async (req, res) => {
  try {
    const museum = await Museum.findById(req.params.id);
    if (!museum) {
      return res.status(404).json({ message: 'Museum not found' });
    }
    res.status(200).json(museum);
  } catch (error) {
    console.error('Error fetching museum:', error);
    res.status(500).json({ message: 'Error fetching museum', error: error.message });
  }
});

// POST create new museum with image upload
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const {
      name,
      description,
      longDescription,
      location,
      packages,
      openingHours,
      isActive = true
    } = req.body;

    // Validate required fields
    if (!name || !description || !longDescription || !location || !packages || !openingHours) {
      return res.status(400).json({ 
        message: 'Name, description, longDescription, location, packages, and openingHours are required' 
      });
    }

    // Parse JSON fields if they are strings
    const parsedLocation = typeof location === 'string' ? JSON.parse(location) : location;
    const parsedPackages = typeof packages === 'string' ? JSON.parse(packages) : packages;
    const parsedOpeningHours = typeof openingHours === 'string' ? JSON.parse(openingHours) : openingHours;

    // Upload image to Cloudinary if provided
    let imageUrl = '';
    if (req.file) {
      try {
        const result = await uploadToCloudinary(req.file.buffer);
        imageUrl = result.secure_url;
      } catch (uploadError) {
        console.error('Error uploading image:', uploadError);
        return res.status(400).json({ 
          message: 'Error uploading image', 
          error: uploadError.message 
        });
      }
    }

    const newMuseum = new Museum({
      name,
      description,
      longDescription,
      location: parsedLocation,
      packages: parsedPackages || [],
      openingHours: parsedOpeningHours || {},
      images: imageUrl,
      isActive: isActive === 'true' || isActive === true
    });

    const savedMuseum = await newMuseum.save();
    res.status(201).json(savedMuseum);
  } catch (error) {
    console.error('Error creating museum:', error);
    res.status(400).json({ message: 'Error creating museum', error: error.message });
  }
});

// PUT update museum by ID
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const {
      name,
      description,
      longDescription,
      location,
      packages,
      openingHours,
      isActive
    } = req.body;

    const updateData = {};

    if (name) updateData.name = name;
    if (description) updateData.description = description;
    if (longDescription) updateData.longDescription = longDescription;
    if (location) {
      updateData.location = typeof location === 'string' ? JSON.parse(location) : location;
    }
    if (packages) {
      updateData.packages = typeof packages === 'string' ? JSON.parse(packages) : packages;
    }
    if (openingHours) {
      updateData.openingHours = typeof openingHours === 'string' ? JSON.parse(openingHours) : openingHours;
    }
    if (isActive !== undefined) {
      updateData.isActive = isActive === 'true' || isActive === true;
    }
    
    // Upload new image to Cloudinary if provided
    if (req.file) {
      try {
        const result = await uploadToCloudinary(req.file.buffer);
        updateData.images = result.secure_url;
      } catch (uploadError) {
        console.error('Error uploading image:', uploadError);
        return res.status(400).json({ 
          message: 'Error uploading image', 
          error: uploadError.message 
        });
      }
    }

    const updatedMuseum = await Museum.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedMuseum) {
      return res.status(404).json({ message: 'Museum not found' });
    }

    res.status(200).json(updatedMuseum);
  } catch (error) {
    console.error('Error updating museum:', error);
    res.status(400).json({ message: 'Error updating museum', error: error.message });
  }
});

// DELETE museum by ID (soft delete)
router.delete('/:id', async (req, res) => {
  try {
    const museum = await Museum.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!museum) {
      return res.status(404).json({ message: 'Museum not found' });
    }

    res.status(200).json({ message: 'Museum deleted successfully', museum });
  } catch (error) {
    console.error('Error deleting museum:', error);
    res.status(500).json({ message: 'Error deleting museum', error: error.message });
  }
});

export default router;
