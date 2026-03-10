export type Car = {
  _id: string;
  make: string;
  model: string;
  year: number;
  color: string;
  price: number;
  mileage: number;
  fuelType: "diesel" | "gasoline" | "electric";
  description: string;
  createdAt: string;
  updatedAt: string;
};
export type Movie = {
  _id: string;
  title: string;
  director: string;
  genre: string;
  releaseYear: number;
  rating: number;
  durationMinutes: number;
  language: string;
  summary: string;
  createdAt: string;
  updatedAt: string;
};
export type Song = {
  _id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  releaseYear: number;
  durationSeconds: number;
  language: string;
  label: string;
  createdAt: string;
  updatedAt: string;
};
