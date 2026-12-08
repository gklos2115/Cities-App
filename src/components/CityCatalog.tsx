"use client";

import { useState, type ChangeEvent } from "react";
import type { City, SortMethod } from "../city";
import CityCard from "./CityCard";
import styles from "./CityCatalog.module.css";

type CityCatalogProps = {
  cities: City[];
};

export default function CityCatalog({ cities }: CityCatalogProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [continent, setContinent] = useState("all");
  const [sortMethod, setSortMethod] = useState<SortMethod>("default");
  const continents = Array.from(new Set(cities.map((city) => city.continent)));

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
    setSearchTerm(event.target.value);
  }

  function handleContinentChange(event: ChangeEvent<HTMLSelectElement>) {
    setContinent(event.target.value);
  }

  function handleSortMethodChange(event: ChangeEvent<HTMLSelectElement>) {
    setSortMethod(event.target.value as SortMethod);
  }

  function getCities() {
    const query = searchTerm.trim().toLowerCase();
    const filteredCities = cities.filter((city) => {
      const matchesName = city.name.toLowerCase().includes(query);
      const matchesContinent = continent === "all" || city.continent === continent;

      return matchesName && matchesContinent;
    });

    switch (sortMethod) {
      case "a-z":
        return filteredCities.sort((a, b) => a.name.localeCompare(b.name, "pl"));
      case "price-asc":
        return filteredCities.sort((a, b) => a.dailyCostPln - b.dailyCostPln);
      case "price-desc":
        return filteredCities.sort((a, b) => b.dailyCostPln - a.dailyCostPln);
      default:
        return filteredCities;
    }
  }

  function renderCityCards(visibleCities: City[]) {
    return visibleCities.map((city) => (
      <li key={city.id}>
        <CityCard city={city} />
      </li>
    ));
  }

  const visibleCities = getCities();
  const showContinentBlocks = sortMethod === "default" || continent !== "all";
  const citiesByContinent = new Map<string, City[]>();

  for (const city of visibleCities) {
    const continentCities = citiesByContinent.get(city.continent) ?? [];
    continentCities.push(city);
    citiesByContinent.set(city.continent, continentCities);
  }

  return (
    <section aria-labelledby="cities-heading">
      <header className={styles.header}>
        <h1 id="cities-heading" className={styles.title}>Miasta warte odwiedzenia</h1>
        <p>{cities.length} miast · {continents.length} kontynentów</p>
      </header>
      <div className={styles.search} role="search">
        <label>
          Wyszukaj miasto
          <input type="search" value={searchTerm} onChange={handleSearchChange} />
        </label>
        <label>
          Kontynent
          <select value={continent} onChange={handleContinentChange}>
            <option value="all">Wszystkie kontynenty</option>
            {continents.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label>
          Sortowanie
          <select value={sortMethod} onChange={handleSortMethodChange}>
            <option value="default">Domyślnie</option>
            <option value="a-z">Nazwa A–Z</option>
            <option value="price-asc">Koszt od najniższego</option>
            <option value="price-desc">Koszt od najwyższego</option>
          </select>
        </label>
      </div>
      {visibleCities.length === 0 ? (
        <p className={styles.block} role="status">Nie znaleziono miast.</p>
      ) : showContinentBlocks ? (
        <div className={styles.blocks}>
          {Array.from(citiesByContinent, ([name, continentCities], index) => (
            <section key={name} className={styles.block} aria-labelledby={`continent-${index}`}>
              <h2 id={`continent-${index}`} className={styles.blockTitle}>{name}</h2>
              <ul className={styles.grid}>{renderCityCards(continentCities)}</ul>
            </section>
          ))}
        </div>
      ) : (
        <div className={styles.block}>
          <ul className={styles.grid}>{renderCityCards(visibleCities)}</ul>
        </div>
      )}
    </section>
  );
}
