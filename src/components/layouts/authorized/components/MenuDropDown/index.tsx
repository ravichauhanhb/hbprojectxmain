import React, { useEffect, useRef, useMemo, useCallback } from "react";
import { DownOutlined, LogoutOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../../../../../store/userStore";
import { getFullName, getUserRoleTitle } from "../../../../../utils/common";
import { toast } from "react-hot-toast";
import useUIStore from "../../../../../store/uiStore";
import NameAvatar from "../NameAvatar";

// DropdownMenu component
const DropdownMenu = React.memo(({ 
  children, 
  isOpen, 
  onClose 
}: { 
  children: React.ReactNode; 
  isOpen: boolean; 
  onClose: () => void;
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50"
    >
      <div className="py-1">{children}</div>
    </div>
  );
});

DropdownMenu.displayName = 'DropdownMenu';

const MenuDropDown: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useUserStore();
  const { isDropdownOpen, setDropdownOpen, closeAll } = useUIStore();

  const userFullName = useMemo(() => {
    return (
      getFullName({
        firstName: user?.first_name || "",
        lastName: user?.last_name || "",
      }) || "User"
    );
  }, [user?.first_name, user?.last_name]);

  const userRoleTitle = useMemo(() => {
    return getUserRoleTitle(user?.role?.[0] || "");
  }, [user?.role]);

  const userEmail = useMemo(() => {
    return typeof user?.email === "string" && user?.email.trim() !== ""
      ? user?.email.trim()
      : "No email";
  }, [user?.email]);

  const toggleDropdown = useCallback(() => {
    setDropdownOpen(!isDropdownOpen);
  }, [isDropdownOpen, setDropdownOpen]);

  const handleLogout = useCallback(async () => {
    try {
      await logout();
      toast.success("You have been logged out successfully");
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Failed to logout. Please try again.");
    } finally {
      closeAll();
    }
  }, [logout, navigate, closeAll]);

  return (
    <div className="relative">
      <div
        onClick={toggleDropdown}
        className="flex items-center space-x-2 cursor-pointer p-1 rounded-md hover:bg-gray-100 transition-colors"
        aria-haspopup="true"
        aria-expanded={isDropdownOpen}
      >
        <NameAvatar name={userFullName} size={32} />
        <DownOutlined
          className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
        />
      </div>

      <DropdownMenu isOpen={isDropdownOpen} onClose={() => setDropdownOpen(false)}>
        <div className="px-4 py-2 text-sm border-b border-gray-100">
          <p className="font-medium truncate" title={userEmail}>
            {userEmail}
          </p>
          <p className="text-xs text-gray-500">{userRoleTitle}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
        >
          <LogoutOutlined className="mr-2" />
          Sign out
        </button>
      </DropdownMenu>
    </div>
  );
};

MenuDropDown.displayName = 'MenuDropDown';

export default React.memo(MenuDropDown);
