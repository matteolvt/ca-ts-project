import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchObjectById } from "../../services/api";
import ProductDetail from "../../components/ProductDetail/ProductDetail";

function DetailPage() {
  const { id } = useParams();
  const [object, setObject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchObjectById(id)
      .then((data) => setObject(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="status">Chargement...</p>;
  if (error) return <p className="status error">Erreur: {error.message}</p>;

  return <ProductDetail object={object} />;
}

export default DetailPage;
