import React, { ReactNode } from "react";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import Sidebar from "./components/Sidebar";
import MenuDropDown from "./components/MenuDropDown";
import useUIStore from "../../../store/uiStore";

interface AuthorizedLayoutProps {
  children: ReactNode;
}

const AuthorizedLayout: React.FC<AuthorizedLayoutProps> = ({ children }) => {
  const { isSidebarOpen, toggleSidebar } = useUIStore();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="bg-white border-b border-gray-200 flex items-center justify-between px-6 h-16 sticky top-0 z-10">
        <div className="flex items-center">
          <button
            onClick={toggleSidebar}
            className="p-2 mr-2 rounded-md hover:bg-gray-100 text-gray-600 hover:text-gray-900"
            aria-label="Toggle sidebar"
          >
            {isSidebarOpen ? (
              <MenuUnfoldOutlined size={20} />
            ) : (
              <MenuFoldOutlined size={20} />
            )}
          </button>
          <h1 className="text-xl font-semibold text-gray-800">Hb projectX</h1>
        </div>
        <MenuDropDown />
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside
          className={`bg-white border-r border-gray-200 transition-all duration-300 ease-in-out ${
            isSidebarOpen ? "w-64" : "w-16"
          }`}
        >
          <Sidebar selectedChat={null} onSelectChat={() => {}} />
        </aside>

        <main className="flex-1 flex flex-col overflow-hidden bg-gray-50">
          <div className="bg-white border-b border-gray-200 p-4">
            <h2 className="text-lg font-medium text-gray-900">{"Chat"}</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default AuthorizedLayout;
