"use client";

import { useQuery } from "@tanstack/react-query";
import styles from "./Details.module.css";
import { useParams, useRouter } from "next/navigation";
import { getSongsById } from "@/services/catalogApi";
import Button from "@/components/ui/Button/Button";

export default function MovieDetails() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const { data: song } = useQuery({
    queryKey: ["song", id],
    queryFn: () => getSongsById(id),
  });

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{song?.title}</h2>
      <div className={styles.info}>
        <p>{song?.album}</p>
        <span className={styles.row}>
          Year: {song?.releaseYear} | Artist: {song?.artist} |{" "}
          {song?.durationSeconds} seconds
        </span>
        <span>Label: {song?.label} </span>
        <span>Genre: {song?.genre}$</span>
        <span>Language: {song?.language}$</span>
        <Button handleClick={() => router.back()} buttonText="Go back" />
      </div>
    </div>
  );
}
