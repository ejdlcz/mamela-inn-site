// Edit business details here. Anything in [brackets] is a placeholder.
export const site = {
  showRates: false, // set to true to show room prices and booking totals
  onlineBooking: false, // set to true once the database accepts website bookings
  name: "Mamela's Inn",
  headline: 'At Home Tayo',
  tagline: 'A clean, family-oriented inn in Kiamba, Sarangani, walking distance to the Celebes Sea.',
  // Used when a room has no image_url. Matched against the room name.
  roomImages: { standard: './images/room-standard.jpg', deluxe: './images/room-deluxe.jpg', family: './images/room-family.jpg' },
  heroImage: './images/hero.jpg',
  about: 'We offer a safe and peaceful stay, away from the hustle and bustle of a city. We are excited to have you try and experience our hospitality like home.',
  amenities: [ // [icon name from AmenitiesSection.jsx, label]
    ['wifi', 'Free Wi-Fi'], ['parking', 'Parking'], ['aircon', 'Air conditioning'],
    ['shower', 'Hot shower'], ['tv', 'TV'], ['coffee', 'Coffee and water'], ['breakfast', 'Free breakfast'], ['shield', 'Safe and secure'],
  ],
  address: 'Purok Ilang Ilang, Poblacion, Kiamba, Sarangani Province',
  landmarks: ['Celebes Sea, within walking distance', 'Main highway, a few meters away'],
  mapEmbedUrl: 'https://www.google.com/maps?q=Poblacion,+Kiamba,+Sarangani&output=embed',
  checkIn: '2:00 PM',
  checkOut: '12:00 NN',
  phone: '+63 920 507 6562',
  email: '[hello@example.com]',
  facebook: 'https://www.facebook.com/profile.php?id=61587548870340',
  announcements: ['Free breakfast', 'Poblacion, Kiamba, Sarangani', 'Walking distance to the Celebes Sea', 'Stay, relax, enjoy'],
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
  availabilityView: 'room_availability',
};
