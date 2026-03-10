import { Car, Movie, Song } from "@/types/catalog";
import { api } from "./api";

interface CarsHttpResponse {
  page: number;
  perPage: number;
  totalPages: number;
  totalItems: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  items: Car[];
}
interface CarHttpResponse {
  item: Car;
}
interface MoviesHttpResponse {
  page: number;
  perPage: number;
  totalPages: number;
  totalItems: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  items: Movie[];
}
interface MovieHttpResponse {
  item: Movie;
}
interface SongsHttpResponse {
  page: number;
  perPage: number;
  totalPages: number;
  totalItems: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  items: Song[];
}
interface SongHttpResponse {
  item: Song;
}

interface getCarsProps {
  page?: number;
  query: string;
}
interface getMoviesProps {
  page?: number;
  query: string;
}
interface getSongsProps {
  page?: number;
  query: string;
}

export async function getCars({ page, query }: getCarsProps) {
  const response = await api.get<CarsHttpResponse>("/public/cars", {
    params: {
      page,
      make: query,
    },
  });
  return response.data;
}

export async function getCarById(id: string) {
  const response = await api.get<CarHttpResponse>(`/public/cars/${id}`);
  return response.data.item;
}

export async function getMovies({ page, query }: getMoviesProps) {
  const response = await api.get<MoviesHttpResponse>("/public/movies", {
    params: {
      page,
      title: query,
    },
  });
  return response.data;
}

export async function getMoviesById(id: string) {
  const response = await api.get<MovieHttpResponse>(`/public/movies/${id}`);
  return response.data.item;
}

export async function getSongs({ page, query }: getSongsProps) {
  const response = await api.get<SongsHttpResponse>("/public/songs", {
    params: {
      page,
      title: query,
    },
  });
  return response.data;
}

export async function getSongsById(id: string) {
  const response = await api.get<SongHttpResponse>(`/public/songs/${id}`);
  return response.data.item;
}
