import { useEffect, useState } from "react";
import { fetchAllObjects } from "../../services/api";
import ProductCard from "../../components/ProductCard/ProductCard";
import "./ListPage.css";

function ListPage() {
  const [objects, setObjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAllObjects()
      .then((data) => setObjects(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="status">Chargement...</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <main className="list-page">
      <h1>Catalogue</h1>
      <div className="grid">
        {objects.map((obj) => (
          <ProductCard key={obj.id} object={obj} />
        ))}
      </div>
    </main>
  );
}

export default ListPage;
