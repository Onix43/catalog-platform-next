"use client";

import CatalogCard from "@/components/catalog/CatalogCard/CatalogCard";
import CatalogGrid from "@/components/catalog/CatalogGrid/CatalogGrid";
import { getCars } from "@/services/catalogApi";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Pagination from "@/components/pagination/Pagination";
import SearchBar from "@/components/catalog/SearchBar/SearchBar";
import { useDebouncedCallback } from "use-debounce";

export default function Cars() {
  const [currPage, setCurrPage] = useState(1);
  const [query, setQuery] = useState<string>("");
  const {
    data: cars,
    isFetched,
    isLoading,
  } = useQuery({
    queryKey: ["cars", currPage, query],
    queryFn: () => getCars({ page: currPage, query }),
  });

  const debounced = useDebouncedCallback((value: string) => {
    setQuery(value);
  }, 300);

  return (
    <>
      <SearchBar setQuery={debounced} />
      <CatalogGrid>
        {cars?.items.map((car) => (
          <CatalogCard car={car} key={car._id} />
        ))}
      </CatalogGrid>
      {isFetched && !cars && <p>Sorry, no cars matches your search</p>}
      {isLoading && <p>Loading, please wait...</p>}
      <Pagination
        totalPages={cars?.totalPages ?? 1}
        currentPage={currPage}
        setCurrentPage={setCurrPage}
      />
    </>
  );
}
