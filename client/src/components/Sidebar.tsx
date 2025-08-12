import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { 
  Store, 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  BarChart3, 
  Users, 
  LogOut 
} from 'lucide-react';
import { Link, useLocation } from 'wouter';

export default function Sidebar() {
  const { user, logout, hasRole, hasAnyRole } = useAuth();
  const [location] = useLocation();

  const navigation = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      roles: ['admin'],
    },
    {
      name: 'Inventory',
      href: '/inventory',
      icon: Package,
      roles: ['admin', 'manager'],
    },
    {
      name: 'Billing',
      href: '/billing',
      icon: ShoppingCart,
      roles: ['admin', 'manager', 'cashier'],
    },
    {
      name: 'Reports',
      href: '/reports',
      icon: BarChart3,
      roles: ['admin', 'manager'],
    },
    {
      name: 'Users',
      href: '/users',
      icon: Users,
      roles: ['admin'],
    },
  ];

  const filteredNavigation = navigation.filter(item =>
    hasAnyRole(item.roles)
  );

  return (
    <div className="bg-white shadow-lg w-64 min-h-screen">
      <div className="p-6 border-b">
        <div className="flex items-center space-x-3">
          <Store className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-xl font-bold text-gray-800">Smart Grocery</h1>
            <p className="text-sm text-gray-600">
              {user?.role ? `${user.role.charAt(0).toUpperCase() + user.role.slice(1)} Dashboard` : ''}
            </p>
          </div>
        </div>
      </div>
      
      <nav className="p-4">
        <ul className="space-y-2">
          {filteredNavigation.map((item) => {
            const isActive = location === item.href;
            return (
              <li key={item.name}>
                <Link href={item.href}>
                  <a
                    className={`flex items-center space-x-3 p-3 rounded-lg transition duration-200 ${
                      isActive
                        ? 'bg-blue-50 text-primary'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-primary'
                    }`}
                    data-testid={`nav-${item.name.toLowerCase()}`}
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </a>
                </Link>
              </li>
            );
          })}
        </ul>
        
        <div className="mt-8 pt-4 border-t">
          <Button
            variant="ghost"
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-red-50 hover:text-red-600 transition duration-200 w-full justify-start"
            onClick={logout}
            data-testid="button-logout"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </Button>
        </div>
      </nav>
    </div>
  );
}
