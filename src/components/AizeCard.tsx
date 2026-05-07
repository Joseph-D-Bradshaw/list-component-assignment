import "./AizeCard.css";
import type { ReactNode } from "react";

interface AizeCardProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export default function AizeCard({ title, description, children }: AizeCardProps) {
  return (
    <div className="card">
      <h2 className="card__title">{title}</h2>
      <p className="card__description">{description}</p>
      {children}
    </div>
  );
}
