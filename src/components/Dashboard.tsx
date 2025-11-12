import { Employee, Cloth } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Users, Shirt, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

type DashboardProps = {
  employees: Employee[];
  cloths: Cloth[];
};

export function Dashboard({ employees, cloths }: DashboardProps) {
  const cleanCloths = cloths.filter(c => c.status === 'clean').length;
  const dirtyCloths = cloths.filter(c => c.status === 'dirty').length;
  const inLaundryCloths = cloths.filter(c => c.status === 'in-laundry').length;
  const totalCloths = cloths.reduce((sum, cloth) => sum + cloth.quantity, 0);
  const nearingRetirement = cloths.filter(c => c.washCount >= 80 && c.washCount < 100).length;
  const needsRetirement = cloths.filter(c => c.washCount >= 100).length;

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

  const recentActivity = cloths
    .filter(c => c.lastWashed)
    .sort((a, b) => new Date(b.lastWashed!).getTime() - new Date(a.lastWashed!).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-2">Overview Dashboard</h2>
        <p className="text-slate-600">Monitor hospital linen status in real-time</p>
      </div>

      {/* Alerts */}
      {needsRetirement > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <p className="text-red-900">
                  <strong>{needsRetirement} item(s)</strong> have reached 100+ washes and need immediate retirement
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{employees.filter(e => e.id !== 'admin').length}</div>
            <p className="text-xs text-slate-600 mt-1">Active staff</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Items</CardTitle>
            <Shirt className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{totalCloths}</div>
            <p className="text-xs text-slate-600 mt-1">Items tracked</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Clean</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{cleanCloths}</div>
            <p className="text-xs text-slate-600 mt-1">Ready</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Needs Wash</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{dirtyCloths + inLaundryCloths}</div>
            <p className="text-xs text-slate-600 mt-1">Attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">High Usage</CardTitle>
            <AlertCircle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{nearingRetirement + needsRetirement}</div>
            <p className="text-xs text-slate-600 mt-1">80+ washes</p>
          </CardContent>
        </Card>
      </div>

      {/* Status Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Status Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="text-slate-700">Clean</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-900">{cleanCloths}</span>
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                    {((cleanCloths / cloths.length) * 100).toFixed(0)}%
                  </Badge>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="text-slate-700">In Laundry</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-900">{inLaundryCloths}</span>
                  <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                    {((inLaundryCloths / cloths.length) * 100).toFixed(0)}%
                  </Badge>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <span className="text-slate-700">Dirty</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-900">{dirtyCloths}</span>
                  <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
                    {((dirtyCloths / cloths.length) * 100).toFixed(0)}%
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map(cloth => {
                const employee = employees.find(e => e.id === cloth.employeeId);
                return (
                  <div key={cloth.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                    <div>
                      <p className="text-slate-900 text-sm">{employee?.name}</p>
                      <p className="text-slate-600 text-xs">{cloth.type} - {cloth.washCount} washes</p>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(cloth.status)}
                      <p className="text-xs text-slate-500 mt-1">{cloth.lastWashed}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Employees Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Employees Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead className="hidden md:table-cell">Department</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Clean</TableHead>
                  <TableHead className="hidden sm:table-cell">In Laundry</TableHead>
                  <TableHead>Dirty</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.filter(e => e.id !== 'admin').map(employee => {
                  const employeeCloths = cloths.filter(c => c.employeeId === employee.id);
                  const clean = employeeCloths.filter(c => c.status === 'clean').reduce((sum, c) => sum + c.quantity, 0);
                  const inLaundry = employeeCloths.filter(c => c.status === 'in-laundry').reduce((sum, c) => sum + c.quantity, 0);
                  const dirty = employeeCloths.filter(c => c.status === 'dirty').reduce((sum, c) => sum + c.quantity, 0);
                  const total = employeeCloths.reduce((sum, c) => sum + c.quantity, 0);

                  return (
                    <TableRow key={employee.id}>
                      <TableCell>{employee.name}</TableCell>
                      <TableCell className="hidden md:table-cell">{employee.department}</TableCell>
                      <TableCell>{total}</TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{clean}</Badge>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">{inLaundry}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">{dirty}</Badge>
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
