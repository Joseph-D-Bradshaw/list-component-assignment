import "./AizeListItem.css";
import AddIcon from "../assets/icons/add.svg?react";
import DocumentBlankIcon from "../assets/icons/document-blank.svg?react";
import TagIcon from "../assets/icons/tag.svg?react";

export interface AizeListItemProps {
  title: string;
  description?: string;
  startIcon?: IconName;
  endAction?: AizeButtonProps;
  disabled?: boolean;
}

export default function AizeListItem({
  title,
  description,
  startIcon,
  endAction,
  disabled = false,
}: AizeListItemProps) {
  const endActionProps = endAction
    ? { ...endAction, disabled: disabled || endAction?.disabled }
    : null;

  return (
    <li
      className="list-item"
      data-disabled={disabled}
      aria-disabled={disabled}
      title={description}
    >
      {startIcon && <AizeIcon icon={startIcon} />}

      <div className="list-item__text">
        <AizeListItemTitle title={title} />
        {description && <AizeListItemDescription description={description} />}
      </div>

      {endActionProps && <AizeButton {...endActionProps} />}
    </li>
  );
}

function AizeListItemTitle({ title }: { title: string }) {
  return <h3 className="title">{title}</h3>;
}

function AizeListItemDescription({ description }: { description: string }) {
  return <p className="description">{description}</p>;
}

type IconName = "add" | "document-blank" | "tag";

const iconMap: Record<IconName, React.FC<React.SVGProps<SVGSVGElement>>> = {
  add: AddIcon,
  "document-blank": DocumentBlankIcon,
  tag: TagIcon,
};

interface AizeIconProps {
  icon: IconName;
}

function AizeIcon({ icon }: AizeIconProps) {
  const Icon = iconMap[icon];
  if (!Icon) return null;
  return <Icon className="list-item__icon" aria-hidden />;
}

interface AizeButtonProps {
  icon: IconName;
  onClick: () => void;
  disabled?: boolean;
  label?: string;
}

function AizeButton({
  icon,
  onClick,
  disabled = false,
  label,
}: AizeButtonProps) {
  return (
    <button
      className="list-item__button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
    >
      <AizeIcon icon={icon} />
    </button>
  );
}
