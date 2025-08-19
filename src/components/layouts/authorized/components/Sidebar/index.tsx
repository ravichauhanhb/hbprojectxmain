import React, { useMemo, useCallback } from "react";
import { PlusOutlined } from "@ant-design/icons";
import useUIStore from "../../../../../store/uiStore";

interface SidebarProps {
  selectedChat: string | null;
  onSelectChat: (id: string | null) => void;
}

function getDummyChatHistory(): Array<{ id: string; title: string }> {
  const history = [];
  for (let i = 1; i < 5; i++) {
    history.push({ id: `${i}`, title: `Chat ${i}` });
  }

  return history;
}

const Sidebar = React.memo(({ selectedChat, onSelectChat }: SidebarProps) => {
  const { isSidebarOpen } = useUIStore();

  // Memoize chat history to prevent recreation on every render
  const chatHistory = useMemo(() => getDummyChatHistory(), []);

  const handleNewChat = useCallback(() => {
    onSelectChat("new");
  }, [onSelectChat]);

  const handleChatSelect = useCallback((id: string) => {
    onSelectChat(id);
  }, [onSelectChat]);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4">
        <button
          onClick={handleNewChat}
          className={`flex items-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-3 rounded-md transition-all duration-300 overflow-hidden ${
            !isSidebarOpen ? "justify-center" : "justify-start"
          }`}
          aria-label={isSidebarOpen ? "New chat" : "New"}
        >
          <PlusOutlined />
          {isSidebarOpen && <span>New chat</span>}
        </button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto">
        {isSidebarOpen && (
          <div className="px-2">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
              Recent chats
            </h3>
            <div className="space-y-1">
              {chatHistory.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => handleChatSelect(chat.id)}
                  className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                    selectedChat === chat.id
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <span className="truncate block">{chat.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      {isSidebarOpen && (
        <div className="p-4 border-t border-gray-200">
          <button
            className="w-full text-left p-2 rounded-md text-gray-700 transition-colors hover:bg-gray-100"
            onClick={() => {
              // Handle clear chat history
            }}
          >
            Clear chat history
          </button>
        </div>
      )}
    </div>
  );
});

Sidebar.displayName = 'Sidebar';

export default Sidebar;
