import { create } from 'zustand';

interface UIState {
  isSidebarOpen: boolean;
  isDropdownOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
  setDropdownOpen: (isOpen: boolean) => void;
  closeAll: () => void;
}

const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: true, // Sidebar is open by default
  isDropdownOpen: false,
  
  toggleSidebar: () => set((state) => ({ 
    isSidebarOpen: !state.isSidebarOpen,
    // Close dropdown when toggling sidebar for better mobile experience
    isDropdownOpen: false 
  })),
  
  setSidebarOpen: (isOpen) => set({ 
    isSidebarOpen: isOpen,
    // Close dropdown when explicitly opening/closing sidebar
    isDropdownOpen: isOpen ? false : undefined 
  }),
  
  setDropdownOpen: (isOpen) => set({ 
    isDropdownOpen: isOpen,
    // Close sidebar when opening dropdown on mobile
    isSidebarOpen: isOpen ? false : undefined 
  }),
  
  closeAll: () => set({ 
    isSidebarOpen: false, 
    isDropdownOpen: false 
  })
}));

export default useUIStore;
