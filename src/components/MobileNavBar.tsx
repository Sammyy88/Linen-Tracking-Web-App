import { LayoutDashboard, Users, User } from 'lucide-react';
import { cn } from './ui/utils';

type ViewMode = 'dashboard' | 'admin' | 'user';

type MobileNavBarProps = {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  isAdmin: boolean;
};

export function MobileNavBar({ viewMode, onViewModeChange, isAdmin }: MobileNavBarProps) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50 shadow-lg">
      <div className="flex items-center justify-around px-4 py-3">
        {isAdmin && (
          <>
            <button
              onClick={() => onViewModeChange('dashboard')}
              className={cn(
                'flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all',
                viewMode === 'dashboard'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-slate-600 hover:bg-slate-50'
              )}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span className="text-xs">Dashboard</span>
            </button>
            <button
              onClick={() => onViewModeChange('admin')}
              className={cn(
                'flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all',
                viewMode === 'admin'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-slate-600 hover:bg-slate-50'
              )}
            >
              <Users className="w-5 h-5" />
              <span className="text-xs">Admin</span>
            </button>
          </>
        )}
        <button
          onClick={() => onViewModeChange('user')}
          className={cn(
            'flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all',
            viewMode === 'user'
              ? 'bg-blue-50 text-blue-600'
              : 'text-slate-600 hover:bg-slate-50'
          )}
        >
          <User className="w-5 h-5" />
          <span className="text-xs">Profile</span>
        </button>
      </div>
    </nav>
  );
}
