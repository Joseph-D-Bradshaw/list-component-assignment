import "./AizeList.css";
import type { ReactElement } from "react";
import type { AizeListItemProps } from "./AizeListItem";

interface AizeListProps {
  children?:
    | ReactElement<AizeListItemProps>
    | ReactElement<AizeListItemProps>[];
}

export default function AizeList({ children }: AizeListProps) {
  return <ul className="list">{children}</ul>;
}
