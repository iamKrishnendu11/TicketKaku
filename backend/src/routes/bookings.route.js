// // routes/bookings.js
// import express from 'express';
// import Booking from '../models/booking.model.js';
// const router = express.Router();

// // Get user bookings
// router.get('/', async (req, res) => {
//   try {
//     console.log('Request object:', { 
//       auth: req.auth, 
//       query: req.query, 
//       params: req.params 
//     });
    
//     const userId = req.auth?.userId || req.query?.userId;
//     if (!userId) {
//       return res.status(400).json({ error: 'User ID is required' });
//     }
    
//     const bookings = await Booking.find({ userId }).populate('museumId').sort({ createdAt: -1 });
//     res.json(bookings);
//   } catch (error) {
//     console.error('Error fetching bookings:', error);
//     res.status(500).json({ error: error.message });
//   }
// });

// // Get specific booking with QR code
// router.get('/:bookingId', async (req, res) => {
//   try {
//     const userId = req.auth?.userId || req.query?.userId;
//     const booking = await Booking.findOne({ 
//       bookingId: req.params.bookingId, 
//       userId 
//     }).populate('museumId');
    
//     if (!booking) {
//       return res.status(404).json({ error: 'Booking not found' });
//     }
    
//     res.json(booking);
//   } catch (error) {
//     console.error('Error fetching booking:', error);
//     res.status(500).json({ error: error.message });
//   }
// });

// // Create new booking
// router.post('/', async (req, res) => {
//   try {
//     const {
//       userId,
//       userName,
//       museumId,
//       packageName,
//       bookingDate,
//       numberOfTickets,
//       totalPrice
//     } = req.body;

//     // Validate required fields
//     if (!userId || !userName || !museumId || !bookingDate || !numberOfTickets || !totalPrice) {
//       return res.status(400).json({ 
//         error: 'All fields are required: userId, userName, museumId, bookingDate, numberOfTickets, totalPrice' 
//       });
//     }

//     const newBooking = new Booking({
//       userId,
//       userName,
//       museumId,
//       packageName,
//       bookingDate: new Date(bookingDate),
//       numberOfTickets: parseInt(numberOfTickets),
//       totalPrice: parseFloat(totalPrice),
//       status: 'pending'
//     });

//     const savedBooking = await newBooking.save();
//     await savedBooking.populate('museumId');
    
//     res.status(201).json(savedBooking);
//   } catch (error) {
//     console.error('Error creating booking:', error);
//     res.status(500).json({ error: error.message });
//   }
// });

// // Cancel booking
// router.delete('/:bookingId', async (req, res) => {
//   try {
//     const userId = req.auth?.userId || req.query?.userId;
//     const booking = await Booking.findOne({ 
//       bookingId: req.params.bookingId, 
//       userId 
//     });
    
//     if (!booking) {
//       return res.status(404).json({ error: 'Booking not found' });
//     }
    
//     if (booking.status === 'confirmed') {
//       const visitDate = new Date(booking.bookingDate);
//       const now = new Date();
//       const timeDiff = visitDate - now;
//       const daysDiff = timeDiff / (1000 * 3600 * 24);
      
//       if (daysDiff < 1) {
//         return res.status(400).json({ error: 'Cannot cancel booking less than 24 hours before visit' });
//       }
//     }
    
//     booking.status = 'cancelled';
//     await booking.save();
    
//     res.json({ message: 'Booking cancelled successfully' });
//   } catch (error) {
//     console.error('Error cancelling booking:', error);
//     res.status(500).json({ error: error.message });
//   }
// });

// // Update booking status
// router.put('/:bookingId/status', async (req, res) => {
//   try {
//     const { status } = req.body;
    
//     if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
//       return res.status(400).json({ error: 'Invalid status. Must be pending, confirmed, or cancelled' });
//     }
    
//     const booking = await Booking.findOneAndUpdate(
//       { bookingId: req.params.bookingId },
//       { status },
//       { new: true }
//     ).populate('museumId');
    
//     if (!booking) {
//       return res.status(404).json({ error: 'Booking not found' });
//     }
    
//     res.json(booking);
//   } catch (error) {
//     console.error('Error updating booking status:', error);
//     res.status(500).json({ error: error.message });
//   }
// });

// export default router;
// routes/bookings.js
// routes/bookings.route.js
import express from 'express';
import Booking from '../models/booking.model.js';

const router = express.Router();

// Get all bookings for a user
router.get('/', async (req, res) => {
  try {
    const userId = req.auth?.userId || req.query?.userId;
    if (!userId) return res.status(400).json({ error: 'User ID is required' });

    const bookings = await Booking.find({ userId })
      .populate('museumId')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get specific booking
router.get('/:bookingId', async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.bookingId })
      .populate('museumId');
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    res.json(booking);
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({ error: error.message });
  }
});

// Create new booking (default: confirmed)
router.post('/', async (req, res) => {
  try {
    const {
      userId,
      userName,
      museumId,
      museumName,
      packageName,
      bookingDate,
      numberOfTickets,
      totalPrice
    } = req.body;

    if (!userId || !userName || !museumId || !bookingDate || !numberOfTickets || !totalPrice) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const newBooking = new Booking({
      userId,
      userName,
      museumId,
      museumName,
      packageName,
      bookingDate: new Date(bookingDate),
      numberOfTickets,
      totalPrice
      // bookingId and status auto-generated by schema
    });

    const savedBooking = await newBooking.save();
    await savedBooking.populate('museumId');

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking: savedBooking
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    res.status(500).json({ error: error.message });
  }
});

// Cancel booking
router.delete('/:bookingId', async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.bookingId });
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    booking.status = 'cancelled';
    await booking.save();

    res.json({ success: true, message: 'Booking cancelled successfully', booking });
  } catch (error) {
    console.error('Error cancelling booking:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;