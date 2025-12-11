import React, { type ReactNode } from "react";
import { ChevronRight, ChevronDown, type LucideIcon } from "lucide-react";

interface SidebarButtonProps {
  icon: LucideIcon;
  label: string;
  isExpanded?: boolean;
  hasDropdown?: boolean;
  isActive?: boolean;
  onClick?: () => void;
  children?: ReactNode;
}

const SidebarButton: React.FC<SidebarButtonProps> = ({
  icon: Icon,
  label,
  isExpanded = false,
  hasDropdown = false,
  isActive = false,
  onClick,
  children,
}) => {
  return (
    <div className="w-full">
      <button
        onClick={onClick}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all hover:bg-gray-100 ${
          isActive ? "bg-gray-100" : ""
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center ${
              isActive ? "bg-gray-300" : "bg-gray-200"
            }`}
          >
            <Icon className="w-5 h-5 text-gray-500" />
          </div>
          <span
            className={`text-base ${
              isActive
                ? "text-gray-900 font-semibold"
                : "text-gray-600 font-medium"
            }`}
          >
            {label}
          </span>
        </div>
        {hasDropdown &&
          (isExpanded ? (
            <ChevronDown className="w-5 h-5 text-gray-600" />
          ) : (
            <ChevronRight className="w-5 h-5 text-gray-600" />
          ))}
      </button>
      {isExpanded && children && (
        <div className="ml-4 mt-1 space-y-1">{children}</div>
      )}
    </div>
  );
};

export default SidebarButton;
