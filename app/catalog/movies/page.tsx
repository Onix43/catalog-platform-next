"use client";

import CatalogCard from "@/components/catalog/CatalogCard/CatalogCard";
import CatalogGrid from "@/components/catalog/CatalogGrid/CatalogGrid";
import { getMovies } from "@/services/catalogApi";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Pagination from "@/components/pagination/Pagination";
import SearchBar from "@/components/catalog/SearchBar/SearchBar";
import { useDebouncedCallback } from "use-debounce";

export default function Movies() {
  const [currPage, setCurrPage] = useState(1);
  const [query, setQuery] = useState<string>("");
  const {
    data: movies,
    isFetched,
    isLoading,
  } = useQuery({
    queryKey: ["movies", currPage, query],
    queryFn: () => getMovies({ page: currPage, query }),
  });

  const debounced = useDebouncedCallback((value: string) => {
    setQuery(value);
  }, 300);

  return (
    <>
      <SearchBar setQuery={debounced} />
      <CatalogGrid>
        {movies?.items.map((movie) => (
          <CatalogCard movie={movie} key={movie._id} />
        ))}
      </CatalogGrid>
      {isFetched && !movies && <p>Sorry, no movies matches your search</p>}
      {isLoading && <p>Loading, please wait...</p>}
      <Pagination
        totalPages={movies?.totalPages ?? 1}
        currentPage={currPage}
        setCurrentPage={setCurrPage}
      />
    </>
  );
}
