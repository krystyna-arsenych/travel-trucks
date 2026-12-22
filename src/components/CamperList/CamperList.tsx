"use client";

import { getCampers } from "@/src/lib/api";
import CamperCard from "../CamperCard/CamperCard";
import Loader from "../Loader/Loader";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useState } from "react";
import css from "./CamperList.module.css";
import { CiMap } from "react-icons/ci";
import { MdClear } from "react-icons/md";

const initialFilters = {
     location: "",
    form: "",
    engine: "",
    transmission: ""
}

export default function CamperList() {
  const [filters, setFilters] = useState(initialFilters);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const location = String(formData.get("location") ?? "");
    const form = String(formData.get("form") ?? "");
    const engine = String(formData.get("engine") ?? '');
    const transmission = String(formData.get("transmission") ?? '');

    setFilters({
      location: location,
      form: form,
      engine: engine,
      transmission: transmission,
    });
  };

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["campers", filters],
    queryFn: async ({ pageParam }) => {
      const res = await getCampers({
        page: pageParam,
        perPage: 4,
        location: filters.location || undefined,
        form: filters.form || undefined,
        engine: filters.engine || undefined,
        transmission: filters.transmission || undefined,
      });
      return res.data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      return lastPage.page < lastPage.totalPages
        ? lastPage.page + 1
        : undefined;
    },
  });

  const campers = data?.pages.flatMap((page) => page.campers) ?? [];

  return (
    <div className={css.container}>
      
 <form className={css.form} onSubmit={handleSubmit}>
 <label htmlFor="location" className={css.label}>Location</label>
<div className={css.field}>
          <CiMap size={20} className={css.icon} />
  <input id="location" className={css.input} type="text" name="location" placeholder="City" />
</div>

  <h2 className={css.heading}>Filters</h2>

  <fieldset className={css.group}>
    <legend className={css.legend}>Camper form</legend>
    <label className={css.option}>
      <input type="radio" name="form" value="alcove" />
      Alcove
    </label>
    <label className={css.option}>
      <input type="radio" name="form" value="panel_van" />
      Panel Van
    </label>
    <label className={css.option}>
      <input type="radio" name="form" value="integrated" />
      Integrated
    </label>
    <label className={css.option}>
      <input type="radio" name="form" value="semi_integrated" />
      Semi Integrated
    </label>
  </fieldset>

  <fieldset className={css.group}>
    <legend className={css.legend}>Engine</legend>
    <label className={css.option}>
      <input type="radio" name="engine" value="diesel" />
      Diesel
    </label>
    <label className={css.option}>
      <input type="radio" name="engine" value="petrol" />
      Petrol
    </label>
    <label className={css.option}>
      <input type="radio" name="engine" value="hybrid" />
      Hybrid
    </label>
    <label className={css.option}>
      <input type="radio" name="engine" value="electric" />
      Electric
    </label>
  </fieldset>

  <fieldset className={css.group}>
    <legend className={css.legend}>Transmission</legend>
    <label className={css.option}>
      <input type="radio" name="transmission" value="automatic" />
      Automatic
    </label>
    <label className={css.option}>
      <input type="radio" name="transmission" value="manual" />
      Manual
    </label>
  </fieldset>

  <button className={css.search} type="submit">
    Search
  </button>
  <button
    className={css.reset}
    type="reset"
    onClick={() => setFilters(initialFilters)}
  ><MdClear size={24} className={css.iconReset}/>
    Clear filters
        </button>
        </form>
          
      <div className={css.results}>
      {isLoading && (
  <div className={css.overlay}>
    <Loader />
  </div>
)}
      {isError && <p>Something went wrong</p>}
      {!isError && !isLoading && campers.length===0 && <p>No campers found</p>}
          <ul className={css.list}>
        {campers.map((camper) => (
          <CamperCard key={camper.id} camper={camper}></CamperCard>
        ))}
      </ul>
      {hasNextPage && (
        <button
          type="button"
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? "Loading" : "Load more"}
        </button>
      )}</div>
    </div>
  );
}
