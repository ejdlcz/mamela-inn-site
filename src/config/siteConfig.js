// Edit business details here. Anything in [brackets] is a placeholder.
export const site = {
  name: "Mamela's Inn",
  headline: 'Rest easy at Mamela’s Inn',
  tagline: 'Simple, comfortable rooms. Book directly with us.',
  heroImage: '', // e.g. './hero.jpg' (put the file in a "public" folder)
  about: '[Tell your story: who Mamela is, when the inn opened, and what guests can expect.]',
  amenities: [
    ['📶', 'Free Wi-Fi'], ['🚗', 'Parking'], ['❄️', 'Air conditioning'],
    ['🚿', 'Hot shower'], ['📺', 'TV'], ['☕', 'Coffee and water'],
  ],
  address: '[Street, Barangay, City, Province, Philippines]',
  landmarks: ['[Landmark 1, 5 minutes away]', '[Landmark 2, 10 minutes away]', '[Transport terminal, 15 minutes away]'],
  mapEmbedUrl: 'https://www.google.com/maps?q=Philippines&output=embed',
  checkIn: '2:00 PM',
  checkOut: '12:00 NN',
  phone: '[+63 900 000 0000]',
  email: '[hello@example.com]',
  social: [['Facebook', 'https://facebook.com/'], ['Instagram', 'https://instagram.com/']],
  cancellation: '[Example: free cancellation up to 48 hours before check-in. Later cancellations forfeit the first night.]',
  // Flat fees per stay in PHP (placeholder). Keep the total equal to flat_fee in supabase/rls_policies.sql.
  fees: [{ label: 'Service fee', amount: 200 }],
};

// Map your PMS names here (right side). Also update supabase/rls_policies.sql.
export const db = {
  rooms: {
    table: 'rooms',
    columns: {
      id: 'id', name: 'name', description: 'description', pricePerNight: 'price_per_night',
      maxGuests: 'max_guests', amenities: 'amenities', imageUrl: 'image_url', isActive: 'is_active',
    },
  },
  bookings: {
    table: 'bookings',
    columns: {
      roomId: 'room_id', guestName: 'guest_name', guestEmail: 'guest_email', guestPhone: 'guest_phone',
      checkIn: 'check_in', checkOut: 'check_out', guestsCount: 'guests_count',
      totalAmount: 'total_amount', status: 'status', notes: 'notes',
    },
  },
  bookedRangesFunction: 'get_booked_ranges',
};
