export const hotel = {
  name: "Imperia Boutique Hotel",
  roomCount: 38,
  floors: [
    { floor: 1, deluxe: 8, suite: 0, total: 8 },
    { floor: 2, deluxe: 8, suite: 0, total: 8 },
    { floor: 3, deluxe: 8, suite: 0, total: 8 },
    { floor: 4, deluxe: 6, suite: 1, total: 7 },
    { floor: 5, deluxe: 6, suite: 1, total: 7 }
  ],
  rooms: {
    deluxe: {
      sizeSqFt: 220, sizeSqM: 20, view: "City View", beds: "1 King Bed", bathrooms: 1,
      amenities: ["Mineral Water", "Air Conditioning", "In-Room Dining", "Wi-Fi", "Work Desk", "Kettle", "Hot Water"],
      safety: ["Fire Extinguisher", "Emergency Exit Map", "CCTV"]
    },
    suite: {
      sizeSqFt: 350, sizeSqM: 33, view: "City View", beds: "1 King Bed", livingRooms: 1, bathrooms: 1,
      amenities: ["Mineral Water", "Laundry Service", "Air Conditioning", "In-Room Dining", "Wi-Fi", "Separate Living Area", "Mini Fridge", "Kettle", "Dining Area", "Work Desk", "Dining Table"],
      safety: ["Cash Safety Locker", "Fire Extinguisher", "Emergency Exit Map", "CCTV"],
      bathroomFacilities: ["Bathtub", "Shaving Mirror", "Hot & Cold Water", "Toiletries", "Dental Kit", "Jacuzzi"],
      appliances: ["Refrigerator"]
    }
  }
} as const;
