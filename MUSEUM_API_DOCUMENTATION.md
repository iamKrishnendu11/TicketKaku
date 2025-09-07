# Museum API Documentation

## Overview
This documentation covers the Museum API endpoints for managing museum data with image upload functionality using Cloudinary.

## Setup Requirements

### Backend Dependencies
Make sure you have the following packages installed:
```bash
npm install cloudinary multer multer-storage-cloudinary
```

### Environment Variables
Create a `.env` file in your backend directory with:
```env
MONGODB_URI=mongodb://localhost:27017/ticketkaku
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## API Endpoints

### 1. Get All Museums
**GET** `/api/museums`

Returns all active museums sorted by creation date (newest first).

**Response:**
```json
[
  {
    "_id": "museum_id",
    "name": "Museum Name",
    "description": "Short description",
    "longDescription": "Detailed description",
    "location": {
      "address": "Full address",
      "city": "City name",
      "state": "State name",
      "zipCode": "12345",
      "coordinates": {
        "lat": 22.5448,
        "lng": 88.3426
      }
    },
    "packages": [
      {
        "name": "Package Name",
        "description": "Package description",
        "price": 100,
        "duration": "2 hours",
        "features": ["Feature 1", "Feature 2"],
        "maxTickets": 100,
        "isActive": true
      }
    ],
    "openingHours": {
      "monday": {"open": "10:00 AM", "close": "5:00 PM"},
      "tuesday": {"open": "10:00 AM", "close": "5:00 PM"},
      // ... other days
    },
    "images": "https://cloudinary-url/image.jpg",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### 2. Get Museum by ID
**GET** `/api/museums/:id`

Returns a specific museum by its ID.

**Response:** Same as above but for a single museum.

### 3. Create New Museum
**POST** `/api/museums`

Creates a new museum with optional image upload.

**Content-Type:** `multipart/form-data`

**Form Data:**
- `name` (required): Museum name
- `description` (required): Short description
- `longDescription` (required): Detailed description
- `location` (required): JSON string with location data
- `packages` (optional): JSON string with packages array
- `openingHours` (optional): JSON string with opening hours
- `isActive` (optional): Boolean, defaults to true
- `image` (optional): Image file

**Example Form Data:**
```
name: "Victoria Memorial"
description: "A majestic landmark of Kolkata"
longDescription: "Detailed description..."
location: {"address": "Maidan, Kolkata", "city": "Kolkata", "state": "West Bengal", "coordinates": {"lat": 22.5448, "lng": 88.3426}}
packages: [{"name": "General Entry", "price": 20, "duration": "Full Day", "features": ["Audio Guide"], "maxTickets": 100}]
openingHours: {"monday": {"open": "Closed", "close": "Closed"}, "tuesday": {"open": "10:00 AM", "close": "5:00 PM"}}
image: [file]
```

### 4. Update Museum
**PUT** `/api/museums/:id`

Updates an existing museum. All fields are optional.

**Content-Type:** `multipart/form-data`

**Form Data:** Same as create, but all fields are optional.

### 5. Delete Museum (Soft Delete)
**DELETE** `/api/museums/:id`

Soft deletes a museum by setting `isActive` to false.

### 6. Get Museums by City
**GET** `/api/museums/city/:city`

Returns museums filtered by city name (case-insensitive).

### 7. Get Museums by Package
**GET** `/api/museums/package/:packageId`

Returns museums that have a specific package.

## Frontend Integration

### Museum.jsx Component
The updated `Museum.jsx` component now:
- Fetches data from the API instead of using static data
- Shows loading, error, and empty states
- Displays museum information including location and opening hours
- Renders packages directly from the API data
- Handles image loading errors gracefully

### Environment Variables for Frontend
Add to your frontend `.env` file:
```env
VITE_API_URL=http://localhost:5000
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request (validation errors)
- `404`: Not Found
- `500`: Internal Server Error

Error responses include a message and error details:
```json
{
  "message": "Error message",
  "error": "Detailed error information"
}
```

## Image Upload

Images are automatically:
- Uploaded to Cloudinary
- Resized to 800x600 with auto quality
- Stored in the `ticketkaku/museums` folder
- Returned as a URL for storage in the database

## Usage Examples

### Using curl to create a museum:
```bash
curl -X POST http://localhost:5000/api/museums \
  -F "name=Test Museum" \
  -F "description=Test Description" \
  -F "longDescription=Long test description" \
  -F "location={\"city\":\"Kolkata\",\"state\":\"West Bengal\"}" \
  -F "packages=[{\"name\":\"Entry\",\"price\":50,\"duration\":\"2 hours\"}]" \
  -F "image=@/path/to/image.jpg"
```

### Using JavaScript fetch:
```javascript
const formData = new FormData();
formData.append('name', 'Museum Name');
formData.append('description', 'Description');
formData.append('longDescription', 'Long description');
formData.append('location', JSON.stringify({
  city: 'Kolkata',
  state: 'West Bengal'
}));
formData.append('packages', JSON.stringify([{
  name: 'Entry',
  price: 50,
  duration: '2 hours'
}]));

fetch('http://localhost:5000/api/museums', {
  method: 'POST',
  body: formData
})
.then(response => response.json())
.then(data => console.log(data));
```

## Database Schema

The Museum model includes:
- Basic info: name, description, longDescription
- Location: address, city, state, zipCode, coordinates
- Packages: array of package objects with pricing and details
- Opening hours: object with daily schedules
- Images: Cloudinary URL
- Status: isActive flag for soft deletes
- Timestamps: createdAt

This implementation provides a complete museum management system with image upload capabilities and a responsive frontend interface.
