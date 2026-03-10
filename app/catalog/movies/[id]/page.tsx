"use client";

import { useQuery } from "@tanstack/react-query";
import styles from "./Details.module.css";
import { useParams, useRouter } from "next/navigation";
import { getMoviesById } from "@/services/catalogApi";
import Button from "@/components/ui/Button/Button";

export default function MovieDetails() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const { data: movie } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => getMoviesById(id),
  });

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{movie?.title}</h2>
      <div className={styles.info}>
        <p>{movie?.summary}</p>
        <span className={styles.row}>
          Year: {movie?.releaseYear} | Director: {movie?.director} |{" "}
          {movie?.durationMinutes} minutes
        </span>
        <span>Rating: {movie?.rating} </span>
        <span>Genre: {movie?.genre}$</span>
        <span>Language: {movie?.language}$</span>
        <Button handleClick={() => router.back()} buttonText="Go back" />
      </div>
    </div>
  );
}
