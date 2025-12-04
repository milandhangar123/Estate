// app/data/properties.ts
export interface Property {
  id: number;
  title: string;
  price: number;
  location: string;
  type: string;
  bedrooms: number;
  area: string;
  image: string;
  description?: string;
  gallery?: string[];
  badge?: "HOT" | "NEW" | "FEATURED" | "REDUCED";
}

export const properties: Property[] = [
  {
    id: 1,
    title: "Luxury 3 BHK Apartment",
    price: 7500000,
    location: "Mumbai, Bandra",
    type: "Apartment",
    bedrooms: 3,
    area: "2500 sqft",
    image: "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg",
    description: "Beautiful luxury apartment with modern amenities in prime location.",
    badge: "HOT",
  },
  {
    id: 2,
    title: "Modern Villa with Pool",
    price: 12500000,
    location: "Delhi, DLF",
    type: "Villa",
    bedrooms: 4,
    area: "4500 sqft",
    image: "https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg",
    description: "Spacious villa with swimming pool and garden.",
    badge: "FEATURED",
  },
  {
    id: 3,
    title: "Studio Apartment",
    price: 2500000,
    location: "Bangalore, Whitefield",
    type: "Studio",
    bedrooms: 1,
    area: "800 sqft",
    image: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg",
    description: "Cozy studio perfect for professionals.",
    badge: "NEW",
  },
  {
    id: 4,
    title: "Penthouse with City View",
    price: 25000000,
    location: "Bangalore, Koramangala",
    type: "Penthouse",
    bedrooms: 5,
    area: "6000 sqft",
    image: "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg",
    description: "Exclusive penthouse with panoramic city views.",
    badge: "FEATURED",
  },
  {
    id: 5,
    title: "Cozy 2 BHK Flat",
    price: 4500000,
    location: "Pune, Kalyani Nagar",
    type: "Apartment",
    bedrooms: 2,
    area: "1200 sqft",
    image: "https://images.pexels.com/photos/1457844/pexels-photo-1457844.jpeg",
    description: "Perfect for young couples and small families.",
  },
  {
    id: 6,
    title: "Commercial Office Space",
    price: 5000000,
    location: "Chennai, Nungambakkam",
    type: "Commercial",
    bedrooms: 0,
    area: "2000 sqft",
    image: "https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg",
    description: "Prime office space in business district.",
    badge: "REDUCED",
  },
];
