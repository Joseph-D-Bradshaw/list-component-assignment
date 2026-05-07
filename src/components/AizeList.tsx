import "./AizeList.css";
import type { ReactNode } from "react";

interface AizeListProps {
  children?: ReactNode;
}

export default function AizeList({ children }: AizeListProps) {
  return <ul className="list">{children}</ul>;
}
