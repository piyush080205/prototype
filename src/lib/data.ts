import { PlaceHolderImages } from './placeholder-images';

const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

export const user = {
  name: "Jane Doe",
  email: "jane.doe@university.edu",
  avatar: userAvatar?.imageUrl || "https://picsum.photos/seed/user-avatar/100/100",
};

export const sustainabilityData = {
  score: 82,
  trend: "up",
  campusLevel: "Gold",
};

export const monthlyData = {
  current: {
    month: "November 2023",
    energyKWh: 45000,
    waterLitres: 120000,
    wasteKg: 3200,
    transportKm: 15000,
  },
  previous: {
    month: "October 2023",
    energyKWh: 48000,
    waterLitres: 125000,
    wasteKg: 3500,
    transportKm: 16000,
  },
};

export const chartData = [
  { month: "Jan", energy: 52000, water: 130000 },
  { month: "Feb", energy: 51000, water: 132000 },
  { month: "Mar", energy: 55000, water: 135000 },
  { month: "Apr", energy: 53000, water: 138000 },
  { month: "May", energy: 50000, water: 140000 },
  { month: "Jun", energy: 48000, water: 145000 },
  { month: "Jul", energy: 47000, water: 150000 },
  { month: "Aug", energy: 46000, water: 148000 },
  { month: "Sep", energy: 49000, water: 140000 },
  { month: "Oct", energy: 48000, water: 125000 },
  { month: "Nov", energy: 45000, water: 120000 },
];

export const certificateData = {
  id: "CERT-2023-XYZ-123",
  validity: "Jan 2023 - Dec 2023",
  status: "Blockchain Verified",
};
