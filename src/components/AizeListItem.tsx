import "./AizeListItem.css";
import AddIcon from "../assets/icons/add.svg?react";
import DocumentBlankIcon from "../assets/icons/document-blank.svg?react";
import TagIcon from "../assets/icons/tag.svg?react";

interface AizeListItemProps {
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
    <div className="list-item" data-disabled={disabled} title={description}>
      {startIcon && <AizeIcon icon={startIcon} />}

      <div className="list-item__text">
        <AizeListItemTitle title={title} />
        {description && <AizeListItemDescription description={description} />}
      </div>

      {endActionProps && <AizeButton {...endActionProps} />}
    </div>
  );
}

function AizeListItemTitle({ title }: { title: string }) {
  return <div className="title">{title}</div>;
}

function AizeListItemDescription({ description }: { description: string }) {
  return <div className="description">{description}</div>;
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
  return <Icon className="list-item__icon" />;
}

interface AizeButtonProps {
  icon: IconName;
  onClick: () => void;
  disabled?: boolean;
}

function AizeButton({ icon, onClick, disabled = false }: AizeButtonProps) {
  return (
    <button className="list-item__button" onClick={onClick} disabled={disabled}>
      <AizeIcon icon={icon} />
    </button>
  );
}
