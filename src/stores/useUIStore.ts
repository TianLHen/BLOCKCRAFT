import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

interface UIState {
  // 主题
  theme: 'light' | 'dark' | 'pixel';
  setTheme: (theme: UIState['theme']) => void;
  toggleTheme: () => void;
  
  // 移动端菜单
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  
  // 通知系统
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
  // 便捷的 toast 方法
  showToast: (message: string, type?: 'success' | 'error' | 'warning' | 'info', duration?: number) => void;
  
  // 侧边栏
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      // 主题
      theme: 'pixel',
      setTheme: (theme) => {
        set({ theme });
        document.documentElement.setAttribute('data-theme', theme);
      },
      toggleTheme: () => {
        const { theme, setTheme } = get();
        const themes: UIState['theme'][] = ['pixel', 'light', 'dark'];
        const currentIndex = themes.indexOf(theme);
        const nextIndex = (currentIndex + 1) % themes.length;
        setTheme(themes[nextIndex]);
      },
      
      // 移动端菜单
      isMobileMenuOpen: false,
      setMobileMenuOpen: (isMobileMenuOpen) => set({ isMobileMenuOpen }),
      toggleMobileMenu: () => set((state) => ({ 
        isMobileMenuOpen: !state.isMobileMenuOpen 
      })),
      
      // 通知系统
      toasts: [],
      addToast: (toast) => {
        const id = generateId();
        const newToast: Toast = {
          ...toast,
          id,
          duration: toast.duration || 5000,
        };
        
        set((state) => ({ 
          toasts: [...state.toasts, newToast] 
        }));
        
        // 自动移除
        if (newToast.duration && newToast.duration > 0) {
          setTimeout(() => {
            get().removeToast(id);
          }, newToast.duration);
        }
      },
      removeToast: (id) => set((state) => ({ 
        toasts: state.toasts.filter(t => t.id !== id) 
      })),
      clearToasts: () => set({ toasts: [] }),
      showToast: (message, type = 'info', duration) => {
        get().addToast({ message, type, duration });
      },
      
      // 侧边栏
      isSidebarOpen: true,
      setSidebarOpen: (isSidebarOpen) => set({ isSidebarOpen }),
    }),
    {
      name: 'blockcraft-ui',
      partialize: (state) => ({
        theme: state.theme,
        isSidebarOpen: state.isSidebarOpen,
      }),
    }
  )
);

// 便捷hooks
export const useToast = () => {
  const { addToast, removeToast, clearToasts } = useUIStore();
  
  return {
    success: (message: string, duration?: number) => 
      addToast({ type: 'success', message, duration }),
    error: (message: string, duration?: number) => 
      addToast({ type: 'error', message, duration }),
    warning: (message: string, duration?: number) => 
      addToast({ type: 'warning', message, duration }),
    info: (message: string, duration?: number) => 
      addToast({ type: 'info', message, duration }),
    remove: removeToast,
    clear: clearToasts,
  };
};
