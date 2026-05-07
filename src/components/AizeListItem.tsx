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
  disabled,
}: AizeListItemProps) {
  return (
    <div className="list-item">
      {startIcon ? <AizeIcon icon={startIcon} /> : null}
      <div>
        <AizeListItemTitle title={title} />
        {description ? (
          <AizeListItemDescription description={description} />
        ) : null}
      </div>
      {endAction ? <AizeButton {...endAction} /> : null}
    </div>
  );
}

function AizeListItemTitle({ title }: { title: string }) {
  return <div>{title}</div>;
}

function AizeListItemDescription({ description }: { description: string }) {
  return <div>{description}</div>;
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
  return <Icon />;
}

interface AizeButtonProps {
  icon: IconName;
  onClick: () => void;
}

function AizeButton({ icon, onClick }: AizeButtonProps) {
  return (
    <button onClick={onClick}>
      <AizeIcon icon={icon} />
    </button>
  );
}
