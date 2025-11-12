import { Employee, Cloth } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Mail, Phone, Building2, Calendar, Shirt, CheckCircle2, AlertCircle, Clock, TrendingUp } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Progress } from './ui/progress';

type UserProfileProps = {
  employees: Employee[];
  cloths: Cloth[];
  selectedUserId: string;
  onUpdateCloth: (id: string, updates: Partial<Cloth>) => void;
  isAdmin: boolean;
};

export function UserProfile({ employees, cloths, selectedUserId, isAdmin }: UserProfileProps) {
  const selectedEmployee = employees.find(e => e.id === selectedUserId);
  const userCloths = cloths.filter(c => c.employeeId === selectedUserId);

  if (!selectedEmployee) {
    return <div>No employee selected</div>;
  }

  const cleanItems = userCloths.filter(c => c.status === 'clean');
  const dirtyItems = userCloths.filter(c => c.status === 'dirty');
  const inLaundryItems = userCloths.filter(c => c.status === 'in-laundry');

  const totalQuantity = userCloths.reduce((sum, c) => sum + c.quantity, 0);
  const cleanQuantity = cleanItems.reduce((sum, c) => sum + c.quantity, 0);
  const dirtyQuantity = dirtyItems.reduce((sum, c) => sum + c.quantity, 0);
  const inLaundryQuantity = inLaundryItems.reduce((sum, c) => sum + c.quantity, 0);

  const cleanPercentage = totalQuantity > 0 ? (cleanQuantity / totalQuantity) * 100 : 0;

  // Calculate items nearing retirement
  const nearingRetirement = userCloths.filter(c => c.washCount >= 80 && c.washCount < 100);
  const needsRetirement = userCloths.filter(c => c.washCount >= 100);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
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

  const getStatusIcon = (status: Cloth['status']) => {
    switch (status) {
      case 'clean':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'dirty':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'in-laundry':
        return <Clock className="w-5 h-5 text-blue-600" />;
    }
  };

  const getWashCountBadge = (washCount: number) => {
    if (washCount >= 100) {
      return (
        <Badge className="bg-red-600 text-white hover:bg-red-600">
          ⚠️ {washCount} washes
        </Badge>
      );
    } else if (washCount >= 80) {
      return (
        <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
          ⚠ {washCount} washes
        </Badge>
      );
    }
    return (
      <Badge variant="outline">
        {washCount} washes
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-2">
          {isAdmin ? 'User Profile' : 'My Profile'}
        </h2>
        <p className="text-slate-600">View your clothing status and history</p>
      </div>

      {/* Profile Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-6">
            <Avatar className="h-20 w-20 md:h-24 md:w-24">
              <AvatarFallback className="bg-blue-600 text-white text-xl md:text-2xl">
                {getInitials(selectedEmployee.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-slate-900 mb-2">{selectedEmployee.name}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-600">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">{selectedEmployee.department}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm truncate">{selectedEmployee.email}</span>
                </div>
                {selectedEmployee.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">{selectedEmployee.phone}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Shirt className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">{userCloths.length} clothing types assigned</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts */}
      {(needsRetirement.length > 0 || nearingRetirement.length > 0) && (
        <div className="space-y-3">
          {needsRetirement.length > 0 && (
            <Card className="border-red-200 bg-red-50">
              <CardContent className="pt-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-red-900">
                      <strong>{needsRetirement.length} item(s)</strong> have reached 100+ washes and should be retired
                    </p>
                    <p className="text-xs text-red-700 mt-1">
                      Contact admin to replace: {needsRetirement.map(c => c.type).join(', ')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          {nearingRetirement.length > 0 && (
            <Card className="border-orange-200 bg-orange-50">
              <CardContent className="pt-4">
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-orange-900">
                      <strong>{nearingRetirement.length} item(s)</strong> are nearing retirement (80+ washes)
                    </p>
                    <p className="text-xs text-orange-700 mt-1">
                      {nearingRetirement.map(c => `${c.type} (${c.washCount})`).join(', ')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Status Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Total Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-slate-900">{totalQuantity}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Clean</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="text-slate-900">{cleanQuantity}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">In Laundry</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <span className="text-slate-900">{inLaundryQuantity}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Dirty</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <span className="text-slate-900">{dirtyQuantity}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cleanliness Score */}
      <Card>
        <CardHeader>
          <CardTitle>Cleanliness Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-600 text-sm">Overall cleanliness rate</span>
              <span className="text-slate-900">{cleanPercentage.toFixed(0)}%</span>
            </div>
            <Progress value={cleanPercentage} className="h-2" />
            <p className="text-xs text-slate-500 mt-2">
              {cleanPercentage >= 80 && '✅ Excellent! Most of your items are clean.'}
              {cleanPercentage >= 50 && cleanPercentage < 80 && '👍 Good. Some items need attention.'}
              {cleanPercentage < 50 && '⚠️ Many items need washing.'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Clothing Items Detail */}
      <Card>
        <CardHeader>
          <CardTitle>Your Clothing Items</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead className="hidden sm:table-cell">Qty</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Washes</TableHead>
                  <TableHead className="hidden md:table-cell">Last Washed</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {userCloths.map(cloth => (
                  <TableRow key={cloth.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(cloth.status)}
                        <span>{cloth.type}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{cloth.quantity}</TableCell>
                    <TableCell>{getStatusBadge(cloth.status)}</TableCell>
                    <TableCell>{getWashCountBadge(cloth.washCount)}</TableCell>
                    <TableCell className="hidden md:table-cell">
                      {cloth.lastWashed ? (
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="w-4 h-4 text-slate-400" />
                          {cloth.lastWashed}
                        </div>
                      ) : (
                        <span className="text-slate-400 text-sm">Never washed</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {userCloths.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-slate-500 py-8">
                      No clothing items assigned yet
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Status Legend */}
      <Card>
        <CardHeader>
          <CardTitle>Status Guide</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-900 text-sm">Clean</p>
                  <p className="text-slate-600 text-xs">Items are freshly washed and ready to use</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-900 text-sm">In Laundry</p>
                  <p className="text-slate-600 text-xs">Items are currently being washed</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-900 text-sm">Dirty</p>
                  <p className="text-slate-600 text-xs">Items need to be sent for washing</p>
                </div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-200">
              <p className="text-slate-900 text-sm mb-2">Wash Count Guidelines:</p>
              <div className="space-y-2 text-xs text-slate-600">
                <p>• Items with <strong>80-99 washes</strong> are nearing retirement</p>
                <p>• Items with <strong>100+ washes</strong> should be retired for quality reasons</p>
                <p>• Contact your supervisor when items need replacement</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
