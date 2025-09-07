import mongoose from 'mongoose';
import { nanoid } from 'nanoid'; // A library for creating short, unique IDs

const bookingSchema = new mongoose.Schema({
  bookingId: {
    type: String,
    required: true,
    default: () => nanoid(8), // Generates an 8-character ID like 'y7x4-2gA'
    unique: true,
  },
  userId: { // In a real app, this would be a mongoose.Schema.Types.ObjectId ref to a User
    type: String,
    required: true,
    index: true, // Index for faster queries by user
  },
  userName: {
    type: String,
    required: true,
  },
  museumId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Museum',
    required: true,
  },
  museumName: String,
  packageName: String,
  bookingDate: {
    type: Date,
    required: true,
  },
  numberOfTickets: {
    type: Number,
    required: true,
  },
  totalPrice: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled'],
    default: 'confirmed',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Booking', bookingSchema);
