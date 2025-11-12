import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { AdminPanel } from './components/AdminPanel';
import { UserProfile } from './components/UserProfile';
import { LoginScreen } from './components/LoginScreen';
import { MobileNavBar } from './components/MobileNavBar';
import { Toaster } from './components/ui/sonner';
import { Button } from './components/ui/button';
import { Users, LayoutDashboard, User, LogOut } from 'lucide-react';

export type Employee = {
  id: string;
  name: string;
  department: string;
  email: string;
  phone: string;
  password?: string;
};

export type Cloth = {
  id: string;
  employeeId: string;
  type: string;
  quantity: number;
  status: 'clean' | 'dirty' | 'in-laundry';
  washCount: number;
  lastWashed?: string;
  assignedDate: string;
};

export type UserRole = 'admin' | 'user';

export type CurrentUser = {
  id: string;
  role: UserRole;
  name: string;
};

type ViewMode = 'dashboard' | 'admin' | 'user';

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: 'admin',
      name: 'Admin User',
      department: 'Administration',
      email: 'admin@hospital.com',
      phone: '555-0000',
      password: 'admin123',
    },
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      department: 'Surgery',
      email: 'sarah.j@hospital.com',
      phone: '555-0101',
      password: 'user123',
    },
    {
      id: '2',
      name: 'Nurse Mike Chen',
      department: 'Emergency',
      email: 'mike.c@hospital.com',
      phone: '555-0102',
      password: 'user123',
    },
    {
      id: '3',
      name: 'Dr. Emily Davis',
      department: 'Pediatrics',
      email: 'emily.d@hospital.com',
      phone: '555-0103',
      password: 'user123',
    },
  ]);

  const [cloths, setCloths] = useState<Cloth[]>([
    {
      id: 'c1',
      employeeId: '1',
      type: 'Scrubs',
      quantity: 3,
      status: 'clean',
      washCount: 45,
      lastWashed: '2025-10-28',
      assignedDate: '2025-10-01',
    },
    {
      id: 'c2',
      employeeId: '1',
      type: 'Lab Coat',
      quantity: 2,
      status: 'in-laundry',
      washCount: 78,
      lastWashed: '2025-10-27',
      assignedDate: '2025-10-01',
    },
    {
      id: 'c3',
      employeeId: '2',
      type: 'Scrubs',
      quantity: 4,
      status: 'clean',
      washCount: 32,
      lastWashed: '2025-10-29',
      assignedDate: '2025-10-05',
    },
    {
      id: 'c4',
      employeeId: '2',
      type: 'Gown',
      quantity: 2,
      status: 'dirty',
      washCount: 95,
      lastWashed: '2025-10-25',
      assignedDate: '2025-10-05',
    },
    {
      id: 'c5',
      employeeId: '3',
      type: 'Scrubs',
      quantity: 3,
      status: 'clean',
      washCount: 12,
      lastWashed: '2025-10-28',
      assignedDate: '2025-09-15',
    },
  ]);

  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('dashboard');

  const handleLogin = (email: string, password: string): boolean => {
    const employee = employees.find(
      (e) => e.email === email && e.password === password
    );

    if (employee) {
      const role: UserRole = employee.id === 'admin' ? 'admin' : 'user';
      setCurrentUser({
        id: employee.id,
        role,
        name: employee.name,
      });
      // Set initial view based on role
      setViewMode(role === 'admin' ? 'dashboard' : 'user');
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setViewMode('dashboard');
  };

  const addEmployee = (employee: Omit<Employee, 'id'>) => {
    const newEmployee = {
      ...employee,
      id: Date.now().toString(),
    };
    setEmployees([...employees, newEmployee]);
  };

  const addCloth = (cloth: Omit<Cloth, 'id'>) => {
    const newCloth = {
      ...cloth,
      id: `c${Date.now()}`,
      washCount: 0,
    };
    setCloths([...cloths, newCloth]);
  };

  const updateCloth = (id: string, updates: Partial<Cloth>) => {
    setCloths(
      cloths.map((cloth) => {
        if (cloth.id === id) {
          const updatedCloth = { ...cloth, ...updates };
          // Increment wash count if status changed to clean
          if (
            updates.status === 'clean' &&
            cloth.status !== 'clean'
          ) {
            updatedCloth.washCount = cloth.washCount + 1;
          }
          return updatedCloth;
        }
        return cloth;
      })
    );
  };

  const deleteCloth = (id: string) => {
    setCloths(cloths.filter((cloth) => cloth.id !== id));
  };

  const deleteEmployee = (id: string) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
    setCloths(cloths.filter((cloth) => cloth.employeeId !== id));
  };

  // If not logged in, show login screen
  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const isAdmin = currentUser.role === 'admin';

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-0">
      {/* Desktop Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 hidden md:block">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-slate-900">Hospital Linen Tracker</h1>
                <p className="text-slate-500 text-sm">
                  {currentUser.name} ({currentUser.role})
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {isAdmin && (
                <>
                  <Button
                    variant={viewMode === 'dashboard' ? 'default' : 'outline'}
                    onClick={() => setViewMode('dashboard')}
                  >
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>
                  <Button
                    variant={viewMode === 'admin' ? 'default' : 'outline'}
                    onClick={() => setViewMode('admin')}
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Admin
                  </Button>
                </>
              )}
              <Button
                variant={viewMode === 'user' ? 'default' : 'outline'}
                onClick={() => setViewMode('user')}
              >
                <User className="w-4 h-4 mr-2" />
                Profile
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 md:hidden">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-slate-900 text-sm">Linen Tracker</h1>
                <p className="text-slate-500 text-xs">{currentUser.name}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 md:py-8">
        {viewMode === 'dashboard' && isAdmin && (
          <Dashboard employees={employees} cloths={cloths} />
        )}
        {viewMode === 'admin' && isAdmin && (
          <AdminPanel
            employees={employees}
            cloths={cloths}
            onAddEmployee={addEmployee}
            onAddCloth={addCloth}
            onUpdateCloth={updateCloth}
            onDeleteCloth={deleteCloth}
            onDeleteEmployee={deleteEmployee}
          />
        )}
        {viewMode === 'user' && (
          <UserProfile
            employees={employees}
            cloths={cloths}
            selectedUserId={currentUser.id}
            onUpdateCloth={updateCloth}
            isAdmin={isAdmin}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileNavBar
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        isAdmin={isAdmin}
      />

      <Toaster />
    </div>
  );
}
