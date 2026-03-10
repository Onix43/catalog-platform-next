"use client";

import CatalogCard from "@/components/catalog/CatalogCard/CatalogCard";
import CatalogGrid from "@/components/catalog/CatalogGrid/CatalogGrid";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Pagination from "@/components/pagination/Pagination";
import SearchBar from "@/components/catalog/SearchBar/SearchBar";
import { useDebouncedCallback } from "use-debounce";
import { getSongs } from "@/services/catalogApi";

export default function Songs() {
  const [currPage, setCurrPage] = useState(1);
  const [query, setQuery] = useState<string>("");
  const {
    data: songs,
    isFetched,
    isLoading,
  } = useQuery({
    queryKey: ["songs", currPage, query],
    queryFn: () => getSongs({ page: currPage, query }),
  });

  const debounced = useDebouncedCallback((value: string) => {
    setQuery(value);
  }, 300);

  return (
    <>
      <SearchBar setQuery={debounced} />
      <CatalogGrid>
        {songs?.items.map((song) => (
          <CatalogCard song={song} key={song._id} />
        ))}
      </CatalogGrid>
      {isFetched && !songs && <p>Sorry, no songs matches your search</p>}
      {isLoading && <p>Loading, please wait...</p>}
      <Pagination
        totalPages={songs?.totalPages ?? 1}
        currentPage={currPage}
        setCurrentPage={setCurrPage}
      />
    </>
  );
}
