"use client";

import { useQuery } from "@tanstack/react-query";
import styles from "./Details.module.css";
import { useParams, useRouter } from "next/navigation";
import { getCarById } from "@/services/catalogApi";
import Button from "@/components/ui/Button/Button";

export default function CarDetails() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const { data: car } = useQuery({
    queryKey: ["car", id],
    queryFn: () => getCarById(id),
  });

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>
        {car?.make} - {car?.model}
      </h2>
      <div className={styles.info}>
        <p>{car?.description}</p>
        <span className={styles.row}>
          Year: {car?.year} | {car?.mileage} km | {car?.fuelType}
        </span>
        <span>Car color: {car?.color} </span>
        <span>Price: {car?.price}$</span>
        <Button handleClick={() => router.back()} buttonText="Go back" />
      </div>
    </div>
  );
}
