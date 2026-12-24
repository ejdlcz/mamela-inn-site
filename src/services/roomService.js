import { supabase, isDemo } from '../config/supabaseClient.js';
import { db } from '../config/siteConfig.js';

const mockRooms = [
  { id: 'demo-1', name: 'Standard Room', description: 'A cozy room for solo travelers or couples.', pricePerNight: 1200, maxGuests: 2, amenities: ['Wi-Fi', 'A/C', 'Private bath'] },
  { id: 'demo-2', name: 'Deluxe Room', description: 'Extra space with a queen bed and work desk.', pricePerNight: 1800, maxGuests: 3, amenities: ['Wi-Fi', 'A/C', 'TV', 'Hot shower'] },
  { id: 'demo-3', name: 'Family Room', description: 'Room for the whole family.', pricePerNight: 2800, maxGuests: 5, amenities: ['Wi-Fi', 'A/C', 'TV', 'Mini fridge'] },
];

// Accepts a text[]/JSON array or a comma-separated string.
const toList = (v) => (Array.isArray(v) ? v : String(v || '').split(',').map((s) => s.trim()).filter(Boolean));

export async function getRooms() {
  if (isDemo) return mockRooms;
  const { table, columns: c } = db.rooms;
  const { data, error } = await supabase
    .from(table)
    .select(Object.values(c).join(','))
    .eq(c.isActive, true)
    .order(c.pricePerNight);
  if (error) throw error;
  return data.map((r) => ({
    id: String(r[c.id]),
    name: r[c.name],
    description: r[c.description],
    pricePerNight: Number(r[c.pricePerNight]),
    maxGuests: r[c.maxGuests],
    amenities: toList(r[c.amenities]),
    imageUrl: r[c.imageUrl],
  }));
}
