import type { City } from "../city";
import CityCard from "./CityCard";
import styles from "./CityCatalog.module.css";

type CityCatalogProps = {
  cities: City[];
};

export default function CityCatalog({ cities }: CityCatalogProps) {
  const citiesByContinent = new Map<string, City[]>();

  for (const city of cities) {
    const continentCities = citiesByContinent.get(city.continent) ?? [];
    continentCities.push(city);
    citiesByContinent.set(city.continent, continentCities);
  }

  return (
    <section aria-labelledby="cities-heading">
      <header className={styles.header}>
        <h1 id="cities-heading" className={styles.title}>Miasta warte odwiedzenia</h1>
        <p>{cities.length} miast · {citiesByContinent.size} kontynentów</p>
      </header>
      <div className={styles.blocks}>
        {Array.from(citiesByContinent, ([continent, continentCities], index) => (
          <section key={continent} className={styles.block} aria-labelledby={`continent-${index}`}>
            <h2 id={`continent-${index}`} className={styles.blockTitle}>{continent}</h2>
            <ul className={styles.grid}>
              {continentCities.map((city) => (
                <li key={city.id}>
                  <CityCard city={city} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
