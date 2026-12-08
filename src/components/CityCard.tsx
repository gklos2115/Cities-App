import type { City } from "../city";
import styles from "./CityCard.module.css";

type CityCardProps = {
  city: City;
};

export default function CityCard({ city }: CityCardProps) {
  const formattedCost = new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(city.dailyCostPln);

  const titleId = `city-${city.id}`;

  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <h3 id={titleId} className={styles.title}>{city.name}</h3>
      <p className={styles.country}>{city.country}</p>
      <p className={styles.description}>{city.description}</p>
      <footer className={styles.cost}>
        <span>Szacunkowy koszt dzienny</span>
        <strong>{formattedCost}</strong>
        <span>na osobę</span>
      </footer>
    </article>
  );
}
