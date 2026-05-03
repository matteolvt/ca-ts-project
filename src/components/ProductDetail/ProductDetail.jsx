import { useNavigate } from "react-router-dom";
import "./ProductDetail.css";

function ProductDetail({ object }) {
  const navigate = useNavigate();

  return (
    <main className="detail-page">
      <button className="back-button" onClick={() => navigate("/")}>
        ← Retour
      </button>
      <div className="detail-card">
        <span className="detail-id">#{object.id}</span>
        <h1 className="detail-name">{object.name}</h1>
        {object.data ? (
          <ul className="detail-specs">
            {Object.entries(object.data).map(([key, value]) => (
              <li key={key}>
                <span className="spec-key">{key}</span>
                <span className="spec-value">{value?.toString()}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="no-data">Aucune donnée disponible</p>
        )}
      </div>
    </main>
  );
}

export default ProductDetail;
