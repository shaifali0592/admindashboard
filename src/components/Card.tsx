// src/components/Card.tsx
import "./Card.css";

interface CardProps {
  title: string;
  value: string | number;
}

const Card = ({ title, value }: CardProps) => {
  return (
    <div className="dashboard-card">
      <div className="card-content">
        <h4 className="card-title">{title}</h4>
        <h2 className="card-value">{value}</h2>
      </div>
      <div className="card-icon">📊</div>
    </div>
  );
};

export default Card;