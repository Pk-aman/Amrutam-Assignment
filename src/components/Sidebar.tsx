import React, { useState } from "react";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  Calendar,
  Stethoscope,
  Package,
  Tag,
  FileQuestion,
  UserCheck,
  Settings,
  Wallet,
  ReceiptText,
} from "lucide-react";
import SidebarButton from "./Elements/SidebarButton";
import type { ViewType } from "../types/navigation";
import type { MenuItem, SidebarProps } from "../types/interfaces";

const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  const [expandedItem, setExpandedItem] = useState<string | null>(
    "ingredients"
  );

  const menuItems: MenuItem[] = [
    {
      id: "dashboard",
      icon: LayoutDashboard,
      label: "Dashboard",
      options: [
        { label: "Option 1", view: "dashboard-option1" },
        { label: "Option 2", view: "dashboard-option2" },
      ],
    },
    {
      id: "doctor",
      icon: UserPlus,
      label: "Doctor",
      options: [
        { label: "Option 1", view: "doctor-option1" },
        { label: "Option 2", view: "doctor-option2" },
      ],
    },
    {
      id: "patients",
      icon: Users,
      label: "Patients",
      options: [
        { label: "Option 1", view: "patients-option1" },
        { label: "Option 2", view: "patients-option2" },
      ],
    },
    {
      id: "appointment",
      icon: Calendar,
      label: "Appointment",
      options: [
        { label: "Option 1", view: "appointment-option1" },
        { label: "Option 2", view: "appointment-option2" },
      ],
    },
    {
      id: "specialties",
      icon: Stethoscope,
      label: "Specialties",
      options: [
        { label: "Option 1", view: "specialties-option1" },
        { label: "Option 2", view: "specialties-option2" },
      ],
    },
    {
      id: "ingredients",
      icon: Package,
      label: "Ingredients",
      options: [
        { label: "Ingredients List", view: "ingredients-list" },
        { label: "Add Ingredients", view: "ingredients-add" },
      ],
    },
    {
      id: "coupons",
      icon: Tag,
      label: "Coupons",
      options: [
        { label: "Option 1", view: "coupons-option1" },
        { label: "Option 2", view: "coupons-option2" },
      ],
    },
    {
      id: "concerns",
      icon: FileQuestion,
      label: "Concerns",
      options: [
        { label: "Option 1", view: "concerns-option1" },
        { label: "Option 2", view: "concerns-option2" },
      ],
    },
    {
      id: "referral",
      icon: UserCheck,
      label: "Referral",
      options: [
        { label: "Option 1", view: "referral-option1" },
        { label: "Option 2", view: "referral-option2" },
      ],
    },
    {
      id: "customization",
      icon: Settings,
      label: "Customization",
      options: [
        { label: "Option 1", view: "customization-option1" },
        { label: "Option 2", view: "customization-option2" },
      ],
    },
    {
      id: "wallet",
      icon: Wallet,
      label: "Wallet",
      options: [
        { label: "Option 1", view: "wallet-option1" },
        { label: "Option 2", view: "wallet-option2" },
      ],
    },
    {
      id: "refund",
      icon: ReceiptText,
      label: "Refund",
      options: [
        { label: "Option 1", view: "refund-option1" },
        { label: "Option 2", view: "refund-option2" },
      ],
    },
  ];

  const toggleDropdown = (itemId: string) => {
    setExpandedItem(expandedItem === itemId ? null : itemId);
  };

  const handleOptionClick = (view: ViewType) => {
    onNavigate(view);
  };

  return (
    <aside className="w-80 w-min-80 h-screen bg-white border-r border-gray-200 overflow-y-auto rounded-r-2xl">
      <div className="p-4 space-y-1">
        {menuItems.map((item) => (
          <SidebarButton
            key={item.id}
            icon={item.icon}
            label={item.label}
            hasDropdown={true}
            isExpanded={expandedItem === item.id}
            isActive={expandedItem === item.id}
            onClick={() => toggleDropdown(item.id)}
          >
            {item.options?.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionClick(option.view)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-gray-50 transition-all ${
                  currentView === option.view ? "bg-green-50" : ""
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center bg-gray-200`}
                >
                  <Calendar className="w-5 h-5 text-gray-600" />
                </div>
                <span
                  className={`text-sm font-medium ${
                    currentView === option.view
                      ? "text-green-700"
                      : "text-gray-700"
                  }`}
                >
                  {option.label}
                </span>
              </button>
            ))}
          </SidebarButton>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
