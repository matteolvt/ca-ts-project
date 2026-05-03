import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ object }) {
  const navigate = useNavigate();

  const preview = object.data ? Object.entries(object.data)[0] : null;

  return (
    <div className="card" onClick={() => navigate(`/object/${object.id}`)}>
      <span className="card-id">#{object.id}</span>
      <h2 className="card-name">{object.name}</h2>
      {preview && (
        <p className="card-meta">
          {preview[0]} : {preview[1]?.toString()}
        </p>
      )}
    </div>
  );
}

export default ProductCard;
