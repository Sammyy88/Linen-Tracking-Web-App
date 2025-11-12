import { useState } from 'react';
import { Employee, Cloth } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Plus, Pencil, Trash2, UserPlus, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type AdminPanelProps = {
  employees: Employee[];
  cloths: Cloth[];
  onAddEmployee: (employee: Omit<Employee, 'id'>) => void;
  onAddCloth: (cloth: Omit<Cloth, 'id'>) => void;
  onUpdateCloth: (id: string, updates: Partial<Cloth>) => void;
  onDeleteCloth: (id: string) => void;
  onDeleteEmployee: (id: string) => void;
};

export function AdminPanel({ 
  employees, 
  cloths, 
  onAddEmployee, 
  onAddCloth, 
  onUpdateCloth, 
  onDeleteCloth,
  onDeleteEmployee 
}: AdminPanelProps) {
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);
  const [isAddClothOpen, setIsAddClothOpen] = useState(false);
  const [retirementAlert, setRetirementAlert] = useState<Cloth | null>(null);

  // Employee form state
  const [employeeName, setEmployeeName] = useState('');
  const [employeeDept, setEmployeeDept] = useState('');
  const [employeeEmail, setEmployeeEmail] = useState('');
  const [employeePhone, setEmployeePhone] = useState('');

  // Cloth form state
  const [clothEmployeeId, setClothEmployeeId] = useState('');
  const [clothType, setClothType] = useState('');
  const [clothQuantity, setClothQuantity] = useState('1');
  const [clothStatus, setClothStatus] = useState<Cloth['status']>('clean');

  const handleAddEmployee = () => {
    if (!employeeName || !employeeDept || !employeeEmail) {
      toast.error('Please fill in all required fields');
      return;
    }

    onAddEmployee({
      name: employeeName,
      department: employeeDept,
      email: employeeEmail,
      phone: employeePhone,
      password: 'user123', // Default password
    });

    setEmployeeName('');
    setEmployeeDept('');
    setEmployeeEmail('');
    setEmployeePhone('');
    setIsAddEmployeeOpen(false);
    toast.success('Employee added successfully');
  };

  const handleAddCloth = () => {
    if (!clothEmployeeId || !clothType || !clothQuantity) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newCloth: Omit<Cloth, 'id' | 'washCount'> = {
      employeeId: clothEmployeeId,
      type: clothType,
      quantity: parseInt(clothQuantity),
      status: clothStatus,
      assignedDate: new Date().toISOString().split('T')[0],
      washCount: 0,
    };

    if (clothStatus === 'clean') {
      newCloth.lastWashed = new Date().toISOString().split('T')[0];
    }

    onAddCloth(newCloth);

    setClothEmployeeId('');
    setClothType('');
    setClothQuantity('1');
    setClothStatus('clean');
    setIsAddClothOpen(false);
    toast.success('Clothing item added successfully');
  };

  const handleUpdateClothStatus = (cloth: Cloth, newStatus: Cloth['status']) => {
    const updates: Partial<Cloth> = { status: newStatus };
    
    if (newStatus === 'clean') {
      updates.lastWashed = new Date().toISOString().split('T')[0];
      
      // Check if wash count will reach 100
      const newWashCount = cloth.washCount + 1;
      if (newWashCount >= 100) {
        setRetirementAlert({ ...cloth, washCount: newWashCount });
      }
    }

    onUpdateCloth(cloth.id, updates);
    toast.success(`Status updated to ${newStatus}`);
  };

  const handleRetireCloth = () => {
    if (retirementAlert) {
      onDeleteCloth(retirementAlert.id);
      setRetirementAlert(null);
      toast.success('Cloth item retired successfully');
    }
  };

  const handleKeepCloth = () => {
    setRetirementAlert(null);
    toast.info('Cloth item kept in inventory');
  };

  const handleDeleteCloth = (id: string) => {
    onDeleteCloth(id);
    toast.success('Clothing item removed');
  };

  const handleDeleteEmployee = (id: string) => {
    const employee = employees.find(e => e.id === id);
    if (window.confirm(`Are you sure you want to delete ${employee?.name}? All associated clothing items will also be removed.`)) {
      onDeleteEmployee(id);
      toast.success('Employee removed');
    }
  };

  const getStatusBadge = (status: Cloth['status']) => {
    switch (status) {
      case 'clean':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Clean</Badge>;
      case 'dirty':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Dirty</Badge>;
      case 'in-laundry':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">In Laundry</Badge>;
    }
  };

  const getWashCountBadge = (washCount: number) => {
    if (washCount >= 100) {
      return <Badge className="bg-red-600 text-white hover:bg-red-600">⚠️ {washCount}</Badge>;
    } else if (washCount >= 80) {
      return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">⚠ {washCount}</Badge>;
    }
    return <Badge variant="outline">{washCount}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-2">Admin Panel</h2>
        <p className="text-slate-600">Manage employees and clothing inventory</p>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Dialog open={isAddEmployeeOpen} onOpenChange={setIsAddEmployeeOpen}>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto">
              <UserPlus className="w-4 h-4 mr-2" />
              Add Employee
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Employee</DialogTitle>
              <DialogDescription>
                Enter the employee details below
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name *</Label>
                <Input
                  id="name"
                  value={employeeName}
                  onChange={(e) => setEmployeeName(e.target.value)}
                  placeholder="Enter full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department *</Label>
                <Input
                  id="department"
                  value={employeeDept}
                  onChange={(e) => setEmployeeDept(e.target.value)}
                  placeholder="e.g., Surgery, Emergency"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={employeeEmail}
                  onChange={(e) => setEmployeeEmail(e.target.value)}
                  placeholder="email@hospital.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={employeePhone}
                  onChange={(e) => setEmployeePhone(e.target.value)}
                  placeholder="555-0000"
                />
              </div>
              <Button onClick={handleAddEmployee} className="w-full">
                Add Employee
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={isAddClothOpen} onOpenChange={setIsAddClothOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              Add Clothing Item
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Clothing Item</DialogTitle>
              <DialogDescription>
                Assign clothing to an employee
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="employee">Employee *</Label>
                <Select value={clothEmployeeId} onValueChange={setClothEmployeeId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select employee" />
                  </SelectTrigger>
                  <SelectContent>
                    {employees.filter(e => e.id !== 'admin').map(emp => (
                      <SelectItem key={emp.id} value={emp.id}>
                        {emp.name} - {emp.department}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Clothing Type *</Label>
                <Select value={clothType} onValueChange={setClothType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Scrubs">Scrubs</SelectItem>
                    <SelectItem value="Lab Coat">Lab Coat</SelectItem>
                    <SelectItem value="Gown">Gown</SelectItem>
                    <SelectItem value="Uniform">Uniform</SelectItem>
                    <SelectItem value="Apron">Apron</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity *</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  value={clothQuantity}
                  onChange={(e) => setClothQuantity(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Initial Status *</Label>
                <Select value={clothStatus} onValueChange={(val) => setClothStatus(val as Cloth['status'])}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="clean">Clean</SelectItem>
                    <SelectItem value="dirty">Dirty</SelectItem>
                    <SelectItem value="in-laundry">In Laundry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddCloth} className="w-full">
                Add Clothing Item
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Retirement Alert Dialog */}
      <AlertDialog open={!!retirementAlert} onOpenChange={(open) => !open && setRetirementAlert(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              Cloth Retirement Notice
            </AlertDialogTitle>
            <AlertDialogDescription>
              This cloth item has reached <strong>100 washes</strong> and should be retired for quality and hygiene reasons.
              {retirementAlert && (
                <div className="mt-4 p-3 bg-slate-50 rounded-lg space-y-1 text-slate-700">
                  <p><strong>Type:</strong> {retirementAlert.type}</p>
                  <p><strong>Employee:</strong> {employees.find(e => e.id === retirementAlert.employeeId)?.name}</p>
                  <p><strong>Total Washes:</strong> {retirementAlert.washCount}</p>
                </div>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button variant="outline" onClick={handleKeepCloth}>
              Keep in Inventory
            </Button>
            <AlertDialogAction onClick={handleRetireCloth}>
              Retire & Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Employees Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Employees</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead className="hidden md:table-cell">Email</TableHead>
                  <TableHead className="hidden sm:table-cell">Phone</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.filter(e => e.id !== 'admin').map(employee => {
                  const itemCount = cloths.filter(c => c.employeeId === employee.id).length;
                  return (
                    <TableRow key={employee.id}>
                      <TableCell>{employee.name}</TableCell>
                      <TableCell>{employee.department}</TableCell>
                      <TableCell className="hidden md:table-cell">{employee.email}</TableCell>
                      <TableCell className="hidden sm:table-cell">{employee.phone}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{itemCount} items</Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteEmployee(employee.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Clothing Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>Clothing Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="hidden sm:table-cell">Qty</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Washes</TableHead>
                  <TableHead className="hidden md:table-cell">Last Washed</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cloths.map(cloth => {
                  const employee = employees.find(e => e.id === cloth.employeeId);
                  return (
                    <TableRow key={cloth.id}>
                      <TableCell>{employee?.name}</TableCell>
                      <TableCell>{cloth.type}</TableCell>
                      <TableCell className="hidden sm:table-cell">{cloth.quantity}</TableCell>
                      <TableCell>{getStatusBadge(cloth.status)}</TableCell>
                      <TableCell>{getWashCountBadge(cloth.washCount)}</TableCell>
                      <TableCell className="hidden md:table-cell">{cloth.lastWashed || 'N/A'}</TableCell>
                      <TableCell>
                        <div className="flex gap-1 flex-col sm:flex-row">
                          <Select 
                            value={cloth.status} 
                            onValueChange={(val) => handleUpdateClothStatus(cloth, val as Cloth['status'])}
                          >
                            <SelectTrigger className="h-8 w-[110px]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="clean">Clean</SelectItem>
                              <SelectItem value="dirty">Dirty</SelectItem>
                              <SelectItem value="in-laundry">In Laundry</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteCloth(cloth.id)}
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
