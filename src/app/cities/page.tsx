import cities from "../../cities.json";
import CityCatalog from "../../components/CityCatalog";

export default function Cities() {
  return (
    <main className="container">
      <CityCatalog cities={cities} />
    </main>
  );
}
