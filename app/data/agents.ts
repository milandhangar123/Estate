// app/data/agents.ts
export interface Agent {
  id: number;
  name: string;
  specialization: string;
  properties: number;
  rating: number;
  reviews: number;
  image: string;
  phone: string;
  email: string;
}

export const agents: Agent[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    specialization: "Luxury Apartments",
    properties: 145,
    rating: 4.8,
    reviews: 89,
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    phone: "+91-9876543210",
    email: "rahul@estatehub.com",
  },
  {
    id: 2,
    name: "Priya Singh",
    specialization: "Commercial Properties",
    properties: 98,
    rating: 4.7,
    reviews: 76,
    image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg",
    phone: "+91-9876543211",
    email: "priya@estatehub.com",
  },
  {
    id: 3,
    name: "Vikram Patel",
    specialization: "Residential Villas",
    properties: 127,
    rating: 4.9,
    reviews: 94,
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
    phone: "+91-9876543212",
    email: "vikram@estatehub.com",
  },
  {
    id: 4,
    name: "Aisha Verma",
    specialization: "Budget Properties",
    properties: 156,
    rating: 4.6,
    reviews: 82,
    image: "https://images.pexels.com/photos/1181537/pexels-photo-1181537.jpeg",
    phone: "+91-9876543213",
    email: "aisha@estatehub.com",
  },
];
